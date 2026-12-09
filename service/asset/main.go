package asset

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"strings"
	"time"

	assetmodel "github.com/dever-package/bot/model/asset"
	projectmodel "github.com/dever-package/bot/model/project"
	teammodel "github.com/dever-package/bot/model/team"
	workspacemodel "github.com/dever-package/bot/model/workspace"
	botprotocol "github.com/dever-package/bot/service/energon/protocol"
	"github.com/dever-package/bot/service/internal/dbop"
	"github.com/shemic/dever/orm"
)

type Service struct{}

var errCurrentAssetVersionChanged = errors.New("当前版本已更新，请刷新后再创建修订稿")

type SaveVersionRequest struct {
	// WritingWrite is set only by the owning transactional writing service.
	WritingWrite bool
	AssetID      uint64
	UserID       uint64
	ProjectID    uint64
	CanvasID     uint64
	BodyID       uint64
	TeamID       uint64
	FlowID       uint64
	AssetCateID  uint64
	CollectionID uint64
	RunID        uint64
	NodeRunID    uint64
	ReleaseID    uint64
	RequestID    string
	NodeKey      string
	SourceType   string
	SourceID     uint64
	SourceName   string
	Source       map[string]any
	Name         string
	Kind         string
	Role         string
	Content      any
	Sort         int

	expectedCurrentVersionID uint64
}

func NewService() Service {
	return Service{}
}

func (Service) Find(ctx context.Context, id uint64) *assetmodel.Asset {
	if id == 0 {
		return nil
	}
	return assetmodel.NewAssetModel().Find(ctx, map[string]any{"id": id})
}

func (Service) FindProjectAsset(ctx context.Context, projectID uint64, id uint64) *assetmodel.Asset {
	if projectID == 0 || id == 0 {
		return nil
	}
	return assetmodel.NewAssetModel().Find(ctx, map[string]any{
		"id":         id,
		"project_id": projectID,
	})
}

func (Service) LatestProjectAssetByCate(ctx context.Context, projectID uint64, canvasID uint64, assetCateID uint64) (*assetmodel.Asset, *assetmodel.Version) {
	if projectID == 0 || assetCateID == 0 {
		return nil, nil
	}
	latest := assetmodel.NewAssetModel().Find(ctx, map[string]any{
		"project_id":    projectID,
		"canvas_id":     canvasID,
		"asset_cate_id": assetCateID,
		"role":          assetmodel.RoleWork,
		"status":        assetmodel.StatusCurrent,
		"version_id":    map[string]any{"gt": 0},
	}, map[string]any{
		"order": "main.version_id desc,main.id desc",
	})
	if latest == nil {
		return nil, nil
	}
	return latest, Service{}.FindVersion(ctx, latest.VersionID)
}

func (Service) FindVersion(ctx context.Context, id uint64) *assetmodel.Version {
	if id == 0 {
		return nil
	}
	return assetmodel.NewVersionModel().Find(ctx, map[string]any{"id": id})
}

func (Service) ListProject(
	ctx context.Context,
	projectID uint64,
	flowID uint64,
	kind string,
	requestedPage int,
	requestedPageSize int,
) (map[string]any, error) {
	page, pageSize := normalizeAssetPage(requestedPage, requestedPageSize)
	if projectID == 0 {
		return emptyAssetPage(page, pageSize), nil
	}
	filter := map[string]any{
		"project_id": projectID,
		"status":     assetmodel.StatusCurrent,
		"version_id": map[string]any{"gt": 0},
	}
	if flowID > 0 {
		filter["flow_id"] = flowID
	}
	if kind = NormalizeKindFilter(kind); kind != "" {
		filter["kind"] = kind
	} else {
		filter["kind"] = map[string]any{"neq": assetmodel.KindCollection}
	}
	assetModel := assetmodel.NewAssetModel()
	total := int(assetModel.Count(ctx, filter))
	rows := assetModel.Select(ctx, filter, map[string]any{
		"order":    "main.sort asc,main.id desc",
		"page":     page,
		"pageSize": pageSize,
	})
	versions := currentVersionsByID(ctx, rows, QueryContentFull)
	items := make([]map[string]any, 0, len(rows))
	for _, row := range rows {
		if row != nil {
			items = append(items, assetListMap(*row, versions[row.VersionID], QueryContentFull))
		}
	}
	return map[string]any{
		"items":     items,
		"page":      page,
		"page_size": pageSize,
		"total":     total,
		"has_more":  page*pageSize < total,
	}, nil
}

func (Service) ProjectDetail(ctx context.Context, projectID uint64, assetID uint64) (map[string]any, error) {
	service := Service{}
	asset := service.FindProjectAsset(ctx, projectID, assetID)
	if asset == nil {
		return nil, fmt.Errorf("资产不存在")
	}
	return service.detail(ctx, *asset), nil
}

func (Service) SaveVersion(ctx context.Context, req SaveVersionRequest) (*assetmodel.Asset, *assetmodel.Version, error) {
	var err error
	req, err = normalizeSaveVersionRequest(ctx, req)
	if err != nil {
		return nil, nil, err
	}
	result, err := withAssetSaveLock(ctx, req, func() (saveVersionResult, error) {
		var result saveVersionResult
		save := func(writeCtx context.Context) error {
			asset, version, saveErr := saveVersion(writeCtx, req)
			result = saveVersionResult{Asset: asset, Version: version}
			return saveErr
		}
		if req.expectedCurrentVersionID != 0 {
			saveErr := orm.Transaction(ctx, save)
			return result, saveErr
		}
		saveErr := save(ctx)
		return result, saveErr
	})
	return result.Asset, result.Version, err
}

// SaveVersionInTransaction is for callers whose business terminal state and
// asset write are already protected by the same transaction.
func (Service) SaveVersionInTransaction(ctx context.Context, req SaveVersionRequest) (*assetmodel.Asset, *assetmodel.Version, error) {
	normalized, err := normalizeSaveVersionRequest(ctx, req)
	if err != nil {
		return nil, nil, err
	}
	return saveVersion(ctx, normalized)
}

func normalizeSaveVersionRequest(ctx context.Context, req SaveVersionRequest) (SaveVersionRequest, error) {
	req.Name = strings.TrimSpace(req.Name)
	req.NodeKey = strings.TrimSpace(req.NodeKey)
	req.SourceType = NormalizeSourceType(req.SourceType)
	req.SourceName = strings.TrimSpace(req.SourceName)
	req.Kind = NormalizeKind(req.Kind)
	req.Role = NormalizeRole(req.Role)
	if req.TeamID == 0 {
		return SaveVersionRequest{}, fmt.Errorf("资产缺少团队")
	}
	switch req.SourceType {
	case assetmodel.SourceProject:
		if req.ProjectID == 0 {
			return SaveVersionRequest{}, fmt.Errorf("项目资产缺少项目")
		}
		project := projectmodel.NewProjectModel().Find(ctx, map[string]any{
			"id":      req.ProjectID,
			"team_id": req.TeamID,
			"status":  projectmodel.StatusEnabled,
		})
		if project == nil {
			return SaveVersionRequest{}, fmt.Errorf("资产所属项目不存在")
		}
		if err := assignAssetOwner(&req, project.UserID); err != nil {
			return SaveVersionRequest{}, err
		}
		if req.BodyID == 0 {
			req.BodyID = project.BodyID
		}
		if req.SourceName == "" {
			req.SourceName = projectSourceName(ctx, *project, req)
		}
		if req.SourceID == 0 {
			req.SourceID = req.ProjectID
		}
	case assetmodel.SourceTool, assetmodel.SourceDialogue:
		if req.BodyID == 0 || req.SourceID == 0 {
			return SaveVersionRequest{}, fmt.Errorf("工作区资产缺少来源")
		}
		if err := assignWorkspaceAssetOwner(ctx, &req); err != nil {
			return SaveVersionRequest{}, err
		}
		if req.SourceName == "" {
			return SaveVersionRequest{}, fmt.Errorf("工作区资产缺少来源名称")
		}
	case assetmodel.SourceUpload, assetmodel.SourceImport:
		if req.SourceType == assetmodel.SourceUpload && req.SourceID == 0 {
			return SaveVersionRequest{}, fmt.Errorf("上传资产缺少文件")
		}
		if req.SourceName == "" {
			return SaveVersionRequest{}, fmt.Errorf("外部资产缺少来源名称")
		}
		if req.ProjectID > 0 {
			project := projectmodel.NewProjectModel().Find(ctx, map[string]any{
				"id":      req.ProjectID,
				"team_id": req.TeamID,
				"status":  projectmodel.StatusEnabled,
			})
			if project == nil {
				return SaveVersionRequest{}, fmt.Errorf("外部资产所属项目不存在")
			}
			if err := assignAssetOwner(&req, project.UserID); err != nil {
				return SaveVersionRequest{}, err
			}
			if project.BodyID == 0 {
				return SaveVersionRequest{}, fmt.Errorf("外部资产所属项目缺少载体")
			}
			if req.BodyID == 0 {
				req.BodyID = project.BodyID
			}
			if req.BodyID != project.BodyID {
				return SaveVersionRequest{}, fmt.Errorf("外部资产载体与项目不匹配")
			}
		} else {
			if req.BodyID == 0 {
				return SaveVersionRequest{}, fmt.Errorf("外部资产缺少工作区")
			}
			if err := assignWorkspaceAssetOwner(ctx, &req); err != nil {
				return SaveVersionRequest{}, err
			}
		}
	default:
		return SaveVersionRequest{}, fmt.Errorf("资产来源不合法")
	}
	if req.CanvasID > 0 && req.ProjectID == 0 {
		return SaveVersionRequest{}, fmt.Errorf("资产画布缺少所属项目")
	}
	if req.CanvasID > 0 {
		canvas := projectmodel.NewCanvasModel().Find(ctx, map[string]any{
			"id":         req.CanvasID,
			"project_id": req.ProjectID,
			"status":     projectmodel.CanvasStatusEnabled,
		})
		if canvas == nil {
			return SaveVersionRequest{}, fmt.Errorf("资产所属画布不存在")
		}
		if req.AssetCateID > 0 && canvas.AssetCateID != req.AssetCateID {
			return SaveVersionRequest{}, fmt.Errorf("资产分类与画布不一致")
		}
		if req.AssetCateID == 0 {
			req.AssetCateID = canvas.AssetCateID
		}
	}
	if req.Kind == assetmodel.KindCollection {
		if req.CollectionID > 0 {
			return SaveVersionRequest{}, fmt.Errorf("集合不能归入其他集合")
		}
		if req.Role != assetmodel.RoleMaterial {
			return SaveVersionRequest{}, fmt.Errorf("集合必须使用素材角色")
		}
		if req.SourceType != assetmodel.SourceProject || req.ProjectID == 0 {
			return SaveVersionRequest{}, fmt.Errorf("集合必须属于项目")
		}
	} else if req.CollectionID > 0 {
		collection := assetmodel.NewAssetModel().Find(ctx, map[string]any{
			"id":            req.CollectionID,
			"user_id":       req.UserID,
			"team_id":       req.TeamID,
			"project_id":    req.ProjectID,
			"kind":          assetmodel.KindCollection,
			"collection_id": uint64(0),
			"status":        assetmodel.StatusCurrent,
		})
		if collection == nil {
			return SaveVersionRequest{}, fmt.Errorf("资产集合不存在或已不可用")
		}
		if collection.AssetCateID != req.AssetCateID {
			return SaveVersionRequest{}, fmt.Errorf("资产与集合的项目分类不匹配")
		}
		if collection.CanvasID != req.CanvasID {
			return SaveVersionRequest{}, fmt.Errorf("资产与集合的画布不匹配")
		}
	}
	if req.Role == assetmodel.RoleWork && (req.SourceType != assetmodel.SourceProject || req.AssetCateID == 0) {
		return SaveVersionRequest{}, fmt.Errorf("作品必须绑定项目资产分类")
	}
	if req.Role == assetmodel.RoleWork {
		assetCate := teammodel.NewAssetCateModel().Find(ctx, map[string]any{
			"id":      req.AssetCateID,
			"team_id": req.TeamID,
			"status":  teammodel.StatusEnabled,
		})
		if assetCate == nil {
			return SaveVersionRequest{}, fmt.Errorf("作品资产分类不存在或已停用")
		}
	}
	if req.Name == "" {
		return SaveVersionRequest{}, fmt.Errorf("资产名称不能为空")
	}
	if !HasContent(req.Content) {
		return SaveVersionRequest{}, fmt.Errorf("资产内容不能为空")
	}
	return req, nil
}

func assignAssetOwner(req *SaveVersionRequest, userID uint64) error {
	if req == nil || userID == 0 {
		return fmt.Errorf("资产缺少用户")
	}
	if req.UserID > 0 && req.UserID != userID {
		return fmt.Errorf("资产用户与来源不匹配")
	}
	req.UserID = userID
	return nil
}

func assignWorkspaceAssetOwner(ctx context.Context, req *SaveVersionRequest) error {
	if req == nil || req.TeamID == 0 || req.BodyID == 0 {
		return fmt.Errorf("工作区资产缺少用户范围")
	}
	filter := map[string]any{
		"team_id": req.TeamID,
		"body_id": req.BodyID,
		"status":  workspacemodel.TeamWorkspaceStatusEnabled,
	}
	if req.UserID > 0 {
		filter["user_id"] = req.UserID
	}
	rows := workspacemodel.NewTeamWorkspaceModel().Select(ctx, filter, map[string]any{
		"field": "main.user_id",
	})
	ownerID := uint64(0)
	for _, workspace := range rows {
		if workspace == nil || workspace.UserID == 0 {
			continue
		}
		if ownerID > 0 && ownerID != workspace.UserID {
			return fmt.Errorf("工作区资产用户范围不唯一")
		}
		ownerID = workspace.UserID
	}
	if ownerID == 0 {
		return fmt.Errorf("资产所属工作区不存在")
	}
	return assignAssetOwner(req, ownerID)
}

type saveVersionResult struct {
	Asset   *assetmodel.Asset
	Version *assetmodel.Version
}

func saveVersion(ctx context.Context, req SaveVersionRequest) (*assetmodel.Asset, *assetmodel.Version, error) {
	assetModel := assetmodel.NewAssetModel()
	asset := findTargetAsset(ctx, req)
	if !req.WritingWrite {
		if writingOwnedDocument(req.Content) {
			return nil, nil, writingDedicatedWriteError()
		}
		if asset != nil {
			if current := (Service{}).FindVersion(ctx, asset.VersionID); current != nil {
				if writingOwnedDocument(current.Content) {
					return nil, nil, writingDedicatedWriteError()
				}
			}
		}
	}
	if req.AssetID > 0 && asset == nil {
		return nil, nil, fmt.Errorf("目标资产不存在或不属于当前来源")
	}
	now := time.Now()
	if asset == nil {
		sort := req.Sort
		if sort == 0 {
			sort = 100
		}
		assetID, insertErr := insertAsset(ctx, map[string]any{
			"user_id":       req.UserID,
			"project_id":    req.ProjectID,
			"canvas_id":     req.CanvasID,
			"body_id":       req.BodyID,
			"team_id":       req.TeamID,
			"flow_id":       req.FlowID,
			"asset_cate_id": req.AssetCateID,
			"collection_id": req.CollectionID,
			"node_key":      req.NodeKey,
			"source_type":   req.SourceType,
			"source_id":     req.SourceID,
			"source_name":   req.SourceName,
			"name":          req.Name,
			"name_mode":     assetmodel.NameModeAuto,
			"kind":          req.Kind,
			"role":          req.Role,
			"version_id":    0,
			"status":        assetmodel.StatusDraft,
			"sort":          sort,
			"created_at":    now,
		})
		if assetID > 0 {
			asset = assetModel.Find(ctx, map[string]any{
				"id":      assetID,
				"user_id": req.UserID,
				"team_id": req.TeamID,
			})
		}
		if asset == nil {
			asset = assetModel.Find(ctx, assetIdentityFilter(req))
		}
		if asset == nil && insertErr != nil {
			return nil, nil, fmt.Errorf("创建资产失败: %w", insertErr)
		}
	}
	if asset == nil {
		return nil, nil, fmt.Errorf("创建资产失败")
	}
	if version := findSavedVersion(ctx, asset.ID, req.RequestID, req.NodeKey); version != nil {
		current := (Service{}).FindVersion(ctx, asset.VersionID)
		if req.expectedCurrentVersionID != 0 {
			if current == nil {
				return nil, nil, fmt.Errorf("资产当前版本不存在")
			}
			return asset, current, nil
		}
		if current != nil && current.Version > version.Version {
			return asset, current, nil
		}
		if !updateAssetVersionPointer(ctx, asset.ID, req, version.ID) {
			return nil, nil, fmt.Errorf("资产已移入回收站")
		}
		asset = assetModel.Find(ctx, map[string]any{
			"id":      asset.ID,
			"user_id": req.UserID,
			"team_id": req.TeamID,
		})
		if asset == nil {
			return nil, nil, fmt.Errorf("读取资产失败")
		}
		return asset, version, nil
	}
	if req.expectedCurrentVersionID != 0 && asset.VersionID != req.expectedCurrentVersionID {
		return nil, nil, errCurrentAssetVersionChanged
	}
	versionID, err := insertAssetVersionWithRetry(ctx, asset.ID, req, now)
	if err != nil {
		return nil, nil, err
	}
	if !updateAssetVersionPointer(ctx, asset.ID, req, versionID) {
		if req.expectedCurrentVersionID != 0 {
			return nil, nil, errCurrentAssetVersionChanged
		}
		return nil, nil, fmt.Errorf("资产已移入回收站")
	}
	asset = assetModel.Find(ctx, map[string]any{
		"id":      asset.ID,
		"user_id": req.UserID,
		"team_id": req.TeamID,
	})
	version := Service{}.FindVersion(ctx, versionID)
	if asset == nil || version == nil {
		return nil, nil, fmt.Errorf("读取资产版本失败")
	}
	return asset, version, nil
}

func updateAssetVersionPointer(
	ctx context.Context,
	assetID uint64,
	req SaveVersionRequest,
	versionID uint64,
) bool {
	assetModel := assetmodel.NewAssetModel()
	updates := map[string]any{
		"kind":          req.Kind,
		"role":          req.Role,
		"collection_id": req.CollectionID,
		"node_key":      req.NodeKey,
		"source_type":   req.SourceType,
		"source_id":     req.SourceID,
		"source_name":   req.SourceName,
		"version_id":    versionID,
		"status":        assetmodel.StatusCurrent,
		"deleted_at":    nil,
	}
	if req.ProjectID > 0 {
		updates["canvas_id"] = req.CanvasID
	}
	if req.Sort > 0 {
		updates["sort"] = req.Sort
	}
	filters := map[string]any{
		"id":      assetID,
		"user_id": req.UserID,
		"team_id": req.TeamID,
		"status":  map[string]any{"neq": assetmodel.StatusDeleted},
	}
	if req.expectedCurrentVersionID != 0 {
		filters["version_id"] = req.expectedCurrentVersionID
	}
	affected := assetModel.Update(ctx, filters, updates)
	if affected == 0 {
		return false
	}
	assetModel.Update(ctx, map[string]any{
		"id":        assetID,
		"user_id":   req.UserID,
		"team_id":   req.TeamID,
		"name_mode": map[string]any{"neq": assetmodel.NameModeManual},
		"status":    map[string]any{"neq": assetmodel.StatusDeleted},
	}, map[string]any{"name": req.Name})
	return true
}

func assetIdentityFilter(req SaveVersionRequest) map[string]any {
	filter := map[string]any{
		"user_id":     req.UserID,
		"team_id":     req.TeamID,
		"project_id":  req.ProjectID,
		"source_type": req.SourceType,
		"source_id":   req.SourceID,
		"role":        req.Role,
		"status":      map[string]any{"neq": assetmodel.StatusDeleted},
	}
	if req.Kind == assetmodel.KindCollection {
		filter["kind"] = assetmodel.KindCollection
	} else {
		filter["kind"] = map[string]any{"neq": assetmodel.KindCollection}
	}
	if req.SourceType == assetmodel.SourceProject {
		filter["asset_cate_id"] = req.AssetCateID
	}
	if req.ProjectID > 0 {
		filter["canvas_id"] = req.CanvasID
	}
	if req.NodeKey != "" {
		filter["node_key"] = req.NodeKey
	} else {
		filter["body_id"] = req.BodyID
		filter["flow_id"] = req.FlowID
		filter["asset_cate_id"] = req.AssetCateID
		filter["name"] = req.Name
	}
	return filter
}

func findTargetAsset(ctx context.Context, req SaveVersionRequest) *assetmodel.Asset {
	if req.AssetID == 0 {
		return assetmodel.NewAssetModel().Find(ctx, assetIdentityFilter(req))
	}
	asset := assetmodel.NewAssetModel().Find(ctx, map[string]any{
		"id":      req.AssetID,
		"user_id": req.UserID,
		"team_id": req.TeamID,
	})
	if !assetMatchesSaveRequest(asset, req) {
		return nil
	}
	return asset
}

func assetMatchesSaveRequest(asset *assetmodel.Asset, req SaveVersionRequest) bool {
	if asset == nil ||
		asset.Status != assetmodel.StatusCurrent ||
		asset.VersionID == 0 ||
		asset.UserID != req.UserID ||
		asset.TeamID != req.TeamID ||
		asset.ProjectID != req.ProjectID ||
		(req.ProjectID > 0 && asset.CanvasID != req.CanvasID) ||
		asset.SourceType != req.SourceType ||
		asset.SourceID != req.SourceID ||
		asset.CollectionID != req.CollectionID ||
		NormalizeRole(asset.Role) != req.Role {
		return false
	}
	if (asset.Kind == assetmodel.KindCollection) != (req.Kind == assetmodel.KindCollection) {
		return false
	}
	if req.SourceType == assetmodel.SourceProject && asset.AssetCateID != req.AssetCateID {
		return false
	}
	return req.ProjectID > 0 || asset.BodyID == req.BodyID
}

func projectSourceName(ctx context.Context, project projectmodel.Project, req SaveVersionRequest) string {
	parts := []string{strings.TrimSpace(project.Name)}
	if req.AssetCateID > 0 {
		if assetCate := teammodel.NewAssetCateModel().Find(ctx, map[string]any{
			"id":      req.AssetCateID,
			"team_id": req.TeamID,
		}); assetCate != nil {
			parts = appendDistinctText(parts, assetCate.Name)
		}
	}
	nodeName := ""
	if req.FlowID > 0 && req.NodeKey != "" {
		if node := teammodel.NewFlowNodeModel().Find(ctx, map[string]any{
			"flow_id":  req.FlowID,
			"node_key": req.NodeKey,
		}); node != nil {
			nodeName = node.Name
		}
	}
	if nodeName == "" && req.NodeKey != "" {
		nodeName = req.Name
	}
	parts = appendDistinctText(parts, nodeName)
	return strings.Join(parts, " / ")
}

func appendDistinctText(parts []string, value string) []string {
	value = strings.TrimSpace(value)
	if value == "" {
		return parts
	}
	for _, part := range parts {
		if part == value {
			return parts
		}
	}
	return append(parts, value)
}

func (s Service) UpdateVersionContent(ctx context.Context, projectID uint64, assetID uint64, versionID uint64, content any) (*assetmodel.Asset, *assetmodel.Version, error) {
	return s.updateProjectVersionContent(ctx, projectID, SaveContentRequest{
		AssetID: assetID, ExpectedVersionID: versionID, Content: content,
	})
}

// UpdateVersionContentWithBaseline protects structured edits without routing
// them through the ordinary text editor's content validation.
func (s Service) UpdateVersionContentWithBaseline(ctx context.Context, projectID uint64, req SaveContentRequest) (*assetmodel.Asset, *assetmodel.Version, error) {
	if req.ExpectedVersionID == 0 || strings.TrimSpace(req.ExpectedUpdatedAt) == "" {
		return nil, nil, fmt.Errorf("缺少资产版本并发基线")
	}
	return s.updateProjectVersionContent(ctx, projectID, req)
}

func (s Service) updateProjectVersionContent(ctx context.Context, projectID uint64, req SaveContentRequest) (*assetmodel.Asset, *assetmodel.Version, error) {
	assetID := req.AssetID
	asset := s.FindProjectAsset(ctx, projectID, assetID)
	if asset == nil {
		return nil, nil, fmt.Errorf("资产不存在")
	}
	result, err := withAssetSaveLock(ctx, SaveVersionRequest{
		AssetID:      asset.ID,
		UserID:       asset.UserID,
		ProjectID:    asset.ProjectID,
		CanvasID:     asset.CanvasID,
		BodyID:       asset.BodyID,
		TeamID:       asset.TeamID,
		FlowID:       asset.FlowID,
		AssetCateID:  asset.AssetCateID,
		CollectionID: asset.CollectionID,
		SourceType:   asset.SourceType,
		SourceID:     asset.SourceID,
		SourceName:   asset.SourceName,
		Name:         asset.Name,
		Kind:         asset.Kind,
		Role:         NormalizeRole(asset.Role),
		NodeKey:      asset.NodeKey,
	}, func() (saveVersionResult, error) {
		asset, version, err := s.updateVersionContent(ctx, projectID, req)
		return saveVersionResult{Asset: asset, Version: version}, err
	})
	return result.Asset, result.Version, err
}

func (s Service) updateVersionContent(ctx context.Context, projectID uint64, req SaveContentRequest) (*assetmodel.Asset, *assetmodel.Version, error) {
	assetID, versionID := req.AssetID, req.ExpectedVersionID
	asset := s.FindProjectAsset(ctx, projectID, assetID)
	if asset == nil {
		return nil, nil, fmt.Errorf("资产不存在")
	}
	if err := ensureAssetMutable(asset); err != nil {
		return nil, nil, err
	}
	if versionID == 0 {
		versionID = asset.VersionID
	}
	version := s.FindVersion(ctx, versionID)
	if version == nil || version.AssetID != asset.ID {
		return nil, nil, fmt.Errorf("资产版本不存在")
	}
	if writingOwnedDocument(version.Content) {
		return nil, nil, writingDedicatedWriteError()
	}
	if version.ID != asset.VersionID {
		return nil, nil, fmt.Errorf("历史版本不可编辑，请先恢复为新版本")
	}
	if req.ExpectedUpdatedAt != "" && !VersionUpdatedAtMatches(*version, req.ExpectedUpdatedAt) {
		return nil, nil, fmt.Errorf("资产正文已被更新，请刷新后重试")
	}
	affected := assetmodel.NewAssetModel().Update(ctx, map[string]any{
		"id":      asset.ID,
		"user_id": asset.UserID,
		"team_id": asset.TeamID,
		"status":  map[string]any{"neq": assetmodel.StatusDeleted},
	}, map[string]any{
		"status": assetmodel.StatusCurrent,
	})
	if affected == 0 {
		return nil, nil, fmt.Errorf("资产已移入回收站")
	}
	updatedAt := time.Now()
	if req.ExpectedUpdatedAt != "" {
		updatedAt = nextContentBaselineTime(*version, updatedAt)
	}
	versionAffected := assetmodel.NewVersionModel().Update(ctx, map[string]any{"id": version.ID}, map[string]any{
		"content":    jsonText(EnsureDocument(req.Content, asset.Kind)),
		"updated_at": updatedAt,
	})
	if req.ExpectedUpdatedAt != "" && versionAffected == 0 {
		return nil, nil, fmt.Errorf("保存资产正文失败")
	}
	asset = s.FindProjectAsset(ctx, projectID, assetID)
	version = s.FindVersion(ctx, versionID)
	if asset == nil || version == nil {
		return nil, nil, fmt.Errorf("读取资产版本失败")
	}
	return asset, version, nil
}

func (s Service) AssetDetailMap(ctx context.Context, row assetmodel.Asset, current *assetmodel.Version) map[string]any {
	item := AssetToMap(row)
	if current == nil && row.VersionID > 0 {
		current = s.FindVersion(ctx, row.VersionID)
	}
	if current != nil {
		version := VersionToMap(*current)
		item["version"] = version
		item["summary"] = versionContentSummary(version["content"], row.Kind)
	}
	return item
}

func AssetToMap(row assetmodel.Asset) map[string]any {
	return map[string]any{
		"id":            row.ID,
		"project_id":    row.ProjectID,
		"canvas_id":     row.CanvasID,
		"body_id":       row.BodyID,
		"team_id":       row.TeamID,
		"flow_id":       row.FlowID,
		"asset_cate_id": row.AssetCateID,
		"collection_id": row.CollectionID,
		"node_key":      strings.TrimSpace(row.NodeKey),
		"source_type":   row.SourceType,
		"source_id":     row.SourceID,
		"source_name":   row.SourceName,
		"name":          row.Name,
		"name_mode":     NormalizeNameMode(row.NameMode),
		"kind":          row.Kind,
		"role":          NormalizeRole(row.Role),
		"version_id":    row.VersionID,
		"status":        row.Status,
		"sort":          row.Sort,
		"created_at":    row.CreatedAt,
		"deleted_at":    row.DeletedAt,
	}
}

func NormalizeRole(role string) string {
	switch strings.ToLower(strings.TrimSpace(role)) {
	case assetmodel.RoleWork:
		return assetmodel.RoleWork
	default:
		return assetmodel.RoleMaterial
	}
}

func NormalizeNameMode(mode string) string {
	if strings.EqualFold(strings.TrimSpace(mode), assetmodel.NameModeManual) {
		return assetmodel.NameModeManual
	}
	return assetmodel.NameModeAuto
}

func NormalizeSourceType(sourceType string) string {
	switch strings.ToLower(strings.TrimSpace(sourceType)) {
	case assetmodel.SourceProject:
		return assetmodel.SourceProject
	case assetmodel.SourceTool:
		return assetmodel.SourceTool
	case assetmodel.SourceDialogue:
		return assetmodel.SourceDialogue
	case assetmodel.SourceUpload:
		return assetmodel.SourceUpload
	case assetmodel.SourceImport:
		return assetmodel.SourceImport
	default:
		return assetmodel.SourceProject
	}
}

func VersionToMap(row assetmodel.Version) map[string]any {
	item := versionMetadataToMap(row)
	item["content"] = jsonValue(row.Content)
	return item
}

func versionMetadataToMap(row assetmodel.Version) map[string]any {
	item := versionSummaryMetadataToMap(row)
	item["source"] = jsonValue(row.Source)
	return item
}

func versionSummaryMetadataToMap(row assetmodel.Version) map[string]any {
	updatedAt := row.CreatedAt
	if row.UpdatedAt != nil && !row.UpdatedAt.IsZero() {
		updatedAt = *row.UpdatedAt
	}
	return map[string]any{
		"id":          row.ID,
		"asset_id":    row.AssetID,
		"run_id":      row.RunID,
		"node_run_id": row.NodeRunID,
		"release_id":  row.ReleaseID,
		"request_id":  strings.TrimSpace(row.RequestID),
		"node_key":    strings.TrimSpace(row.NodeKey),
		"version":     row.Version,
		"created_at":  row.CreatedAt,
		"updated_at":  updatedAt,
	}
}

func NormalizeKind(kind string) string {
	switch strings.ToLower(strings.TrimSpace(kind)) {
	case assetmodel.KindImage, assetmodel.KindAudio, assetmodel.KindVideo, assetmodel.KindRichText, assetmodel.KindFile, assetmodel.KindCollection:
		return strings.ToLower(strings.TrimSpace(kind))
	case "llm", "text":
		return assetmodel.KindText
	default:
		return assetmodel.KindText
	}
}

func NormalizeKindFilter(kind string) string {
	kind = strings.ToLower(strings.TrimSpace(kind))
	if kind == "" {
		return ""
	}
	return NormalizeKind(kind)
}

func HasContent(value any) bool {
	return hasAssetContent(value, 0)
}

func hasAssetContent(value any, depth int) bool {
	if value == nil || depth > 16 {
		return false
	}
	switch current := value.(type) {
	case string:
		return strings.TrimSpace(current) != ""
	case []any:
		for _, item := range current {
			if hasAssetContent(item, depth+1) {
				return true
			}
		}
		return false
	case []string:
		for _, item := range current {
			if strings.TrimSpace(item) != "" {
				return true
			}
		}
		return false
	case []map[string]any:
		for _, item := range current {
			if hasAssetContent(item, depth+1) {
				return true
			}
		}
		return false
	case map[string]any:
		return assetMapHasContent(current, depth+1)
	case botprotocol.Output:
		return assetMapHasContent(current, depth+1)
	default:
		return true
	}
}

func assetMapHasContent(value map[string]any, depth int) bool {
	if len(value) == 0 {
		return false
	}
	typeName := strings.ToLower(strings.TrimSpace(fmt.Sprint(value["type"])))
	switch typeName {
	case "doc":
		return hasAssetContent(value["content"], depth)
	case "storyboard":
		return hasAssetContent(value["shots"], depth) || hasAssetContent(botprotocol.NormalizeMap(value["screenplay"])["parts"], depth)
	case "file":
		return hasAssetContent(firstMapValue(value, "file_url", "file", "url"), depth)
	}
	// 显式 JSON 中的字段属于业务内容，不按运行事件的字段名过滤。
	if hasJSONContent(value["json"], depth) {
		return true
	}
	for _, key := range []string{
		"text", "content", "body", "result", "output", "rich",
		"image", "images", "image_url", "audio", "audios", "audio_url",
		"video", "videos", "video_url", "file", "files", "file_url", "url",
		"artifacts", "activities", "blocks", "parts", "shots",
	} {
		if hasAssetContent(value[key], depth) {
			return true
		}
	}
	metadata := map[string]bool{
		"type": true, "kind": true, "version": true,
		"reasoning": true, "error": true, "error_code": true, "json": true,
	}
	for key, item := range value {
		if metadata[key] || botprotocol.IsOutputMetadataKey(key) || strings.HasPrefix(key, "_") {
			continue
		}
		if hasAssetContent(item, depth) {
			return true
		}
	}
	return false
}

func hasJSONContent(value any, depth int) bool {
	if value == nil || depth > 16 {
		return false
	}
	switch current := value.(type) {
	case map[string]any:
		for _, field := range current {
			if hasJSONContent(field, depth+1) {
				return true
			}
		}
		return false
	case botprotocol.Output:
		return hasJSONContent(map[string]any(current), depth)
	case []any:
		for _, element := range current {
			if hasJSONContent(element, depth+1) {
				return true
			}
		}
		return false
	case []map[string]any:
		for _, element := range current {
			if hasJSONContent(element, depth+1) {
				return true
			}
		}
		return false
	default:
		return hasAssetContent(value, depth)
	}
}

func firstMapValue(value map[string]any, keys ...string) any {
	for _, key := range keys {
		if current := value[key]; current != nil {
			return current
		}
	}
	return nil
}

func EnsureDocument(raw any, kind string) map[string]any {
	normalizedKind := NormalizeKind(kind)
	if document, ok := raw.(map[string]any); ok && isStructuredAssetDocument(document) {
		if normalizedKind != assetmodel.KindAudio && normalizedKind != assetmodel.KindVideo {
			return document
		}
		cloned := make(map[string]any, len(document))
		for key, value := range document {
			cloned[key] = value
		}
		return enrichMediaDocument(cloned, normalizedKind, raw, contentMediaURLs(raw, normalizedKind)...)
	}
	if mediaURLs := contentMediaURLs(raw, normalizedKind); len(mediaURLs) > 0 {
		return mediaDocumentFromContent(normalizedKind, raw, mediaURLs...)
	}
	text := contentText(raw)
	if text == "" {
		text = "{}"
	}
	return map[string]any{
		"type": "doc",
		"content": []map[string]any{
			{
				"type": "paragraph",
				"content": []map[string]any{
					{"type": "text", "text": text},
				},
			},
		},
	}
}

func contentMediaURLs(value any, kind string) []string {
	return botprotocol.ExtractPrimaryMediaURLs(value, kind)
}

// ContentMediaURLs exposes the canonical media extraction path to business
// services that need to copy an existing asset version without understanding
// every supported content envelope.
func ContentMediaURLs(value any, kind string) []string {
	return contentMediaURLs(value, NormalizeKind(kind))
}

func mediaDocument(kind string, urls ...string) map[string]any {
	urls = distinctMediaURLs(urls)
	if len(urls) == 0 {
		return map[string]any{}
	}
	if len(urls) > 1 {
		return map[string]any{
			"type":                   "media_collection",
			mediaCollectionKey(kind): urls,
		}
	}
	url := urls[0]
	if kind == assetmodel.KindFile {
		return map[string]any{
			"type":     "file",
			"file_url": url,
		}
	}
	nodeType := map[string]string{
		assetmodel.KindImage: "editorMediaImage",
		assetmodel.KindAudio: "editorMediaAudio",
		assetmodel.KindVideo: "editorMediaVideo",
	}[kind]
	return map[string]any{
		"type": "doc",
		"content": []map[string]any{
			{
				"type":  nodeType,
				"attrs": map[string]any{"src": url},
			},
		},
	}
}

func mediaDocumentFromContent(kind string, raw any, urls ...string) map[string]any {
	document := mediaDocument(kind, urls...)
	if len(document) == 0 {
		return document
	}
	return enrichMediaDocument(document, kind, raw, urls...)
}

func enrichMediaDocument(document map[string]any, kind string, raw any, urls ...string) map[string]any {
	if kind == assetmodel.KindImage {
		meta := botprotocol.NormalizeMap(botprotocol.ExtractOutput(raw)["meta"])
		generationMeta := map[string]any{}
		// 保存图片计划及实际来源，便于刷新后复用；运行阶段不属于资产内容。
		for _, key := range []string{
			"output_type", "semantic_planning", "service_id", "service_name",
			"title", "summary", "visual_bible", "aspect_ratio", "items",
			"requested_count", "target_count", "generated_count", "partial",
		} {
			if value, exists := meta[key]; exists {
				generationMeta[key] = value
			}
		}
		if len(generationMeta) > 0 {
			document["meta"] = generationMeta
		}
	} else if kind == assetmodel.KindVideo {
		meta := botprotocol.NormalizeMap(botprotocol.ExtractOutput(raw)["meta"])
		videoMeta := map[string]any{}
		for _, key := range []string{
			"video_review_status",
			"video_review_retried",
			"video_review_warning",
			"video_review_previous_issue",
			"video_review_first_frame_ssim",
			"video_review_hard_cuts",
			"video_review_kept_original",
			"video_review_retry_rejected",
		} {
			if value, exists := meta[key]; exists {
				videoMeta[key] = value
			}
		}
		if len(videoMeta) > 0 {
			document["meta"] = videoMeta
		}
	}
	if durationMS := botprotocol.ExtractMediaDurationMS(raw); durationMS > 0 {
		document["duration_ms"] = durationMS
	}
	if kind == assetmodel.KindAudio {
		output := botprotocol.ExtractOutput(raw)
		if text := strings.TrimSpace(botprotocol.AsText(output["text"])); text != "" && !isURL(text) {
			document["text"] = text
		}
		if lyrics := botprotocol.ExtractLyrics(raw); lyrics != "" {
			document["lyrics"] = lyrics
		}
		if slicedLines := botprotocol.NormalizeMap(output["sliced_lines"]); len(slicedLines) > 0 {
			document["sliced_lines"] = slicedLines
		} else if rawMap := botprotocol.NormalizeMap(raw); len(rawMap) > 0 {
			if directSliced := botprotocol.NormalizeMap(rawMap["sliced_lines"]); len(directSliced) > 0 {
				document["sliced_lines"] = directSliced
			}
		}
	}
	if kind != assetmodel.KindAudio && kind != assetmodel.KindVideo {
		return document
	}
	if mediaFiles := mediaPreviewFiles(raw, kind, urls...); len(mediaFiles) > 0 {
		document["media_files"] = mergeMediaPreviewFiles(document["media_files"], mediaFiles)
	}
	return document
}

func mergeMediaPreviewFiles(existing any, previews []map[string]any) []any {
	result := make([]any, 0, len(previews))
	switch current := existing.(type) {
	case []any:
		result = append(result, current...)
	case []map[string]any:
		for _, item := range current {
			result = append(result, item)
		}
	case nil:
	default:
		result = append(result, current)
	}

	pending := make(map[string]map[string]any, len(previews))
	for _, preview := range previews {
		if mediaURL := strings.TrimSpace(botprotocol.AsText(preview["url"])); mediaURL != "" {
			pending[mediaURL] = preview
		}
	}
	for index, value := range result {
		if mediaURL, ok := value.(string); ok {
			mediaURL = strings.TrimSpace(mediaURL)
			if preview := pending[mediaURL]; preview != nil {
				result[index] = preview
				delete(pending, mediaURL)
			}
			continue
		}
		file, ok := value.(map[string]any)
		if !ok {
			continue
		}
		mediaURL := strings.TrimSpace(botprotocol.AsText(file["url"]))
		preview := pending[mediaURL]
		if preview == nil {
			continue
		}
		updated := make(map[string]any, len(file)+1)
		for key, item := range file {
			updated[key] = item
		}
		updated["thumbnail"] = preview["thumbnail"]
		result[index] = updated
		delete(pending, mediaURL)
	}
	for _, preview := range previews {
		mediaURL := strings.TrimSpace(botprotocol.AsText(preview["url"]))
		if pending[mediaURL] != nil {
			result = append(result, preview)
			delete(pending, mediaURL)
		}
	}
	return result
}

func mediaPreviewFiles(raw any, kind string, urls ...string) []map[string]any {
	if kind != assetmodel.KindAudio && kind != assetmodel.KindVideo {
		return nil
	}
	mediaItems := botprotocol.ExtractPrimaryMediaItems(raw, kind)
	thumbnails := make(map[string]string, len(mediaItems))
	for _, item := range mediaItems {
		if item.Thumbnail != "" {
			thumbnails[item.URL] = item.Thumbnail
		}
	}
	mediaFiles := make([]map[string]any, 0, len(urls))
	for _, mediaURL := range distinctMediaURLs(urls) {
		thumbnail := strings.TrimSpace(thumbnails[mediaURL])
		if thumbnail == "" {
			continue
		}
		mediaFiles = append(mediaFiles, map[string]any{
			"kind":      kind,
			"url":       mediaURL,
			"thumbnail": thumbnail,
		})
	}
	return mediaFiles
}

func mediaCollectionKey(kind string) string {
	switch kind {
	case assetmodel.KindImage:
		return "images"
	case assetmodel.KindAudio:
		return "audios"
	case assetmodel.KindVideo:
		return "videos"
	default:
		return "files"
	}
}

func distinctMediaURLs(urls []string) []string {
	result := make([]string, 0, len(urls))
	seen := map[string]struct{}{}
	for _, url := range urls {
		url = strings.TrimSpace(url)
		if url == "" {
			continue
		}
		if _, exists := seen[url]; exists {
			continue
		}
		seen[url] = struct{}{}
		result = append(result, url)
	}
	return result
}

func isStructuredAssetDocument(document map[string]any) bool {
	if _, ok := WritingDocument(document); ok {
		return true
	}
	typeName := strings.ToLower(strings.TrimSpace(fmt.Sprint(document["type"])))
	switch typeName {
	case "doc":
		return true
	case "collection":
		return true
	case "media_collection":
		return document["images"] != nil ||
			document["audios"] != nil ||
			document["videos"] != nil ||
			document["files"] != nil
	case "storyboard":
		return document["shots"] != nil
	case "storyboard_grid":
		return document["frames"] != nil
	case "file":
		return document["file_url"] != nil || document["file"] != nil
	}
	format := strings.ToLower(strings.TrimSpace(fmt.Sprint(document["format"])))
	return format == "markdown" || format == "rich_json"
}

func nextVersion(ctx context.Context, assetID uint64) int {
	latest := assetmodel.NewVersionModel().Find(ctx, map[string]any{"asset_id": assetID}, map[string]any{
		"field": "main.version",
		"order": "main.version desc",
	})
	if latest == nil {
		return 1
	}
	return latest.Version + 1
}

func insertAsset(ctx context.Context, record map[string]any) (uint64, error) {
	id, err := dbop.Insert(func() int64 {
		return assetmodel.NewAssetModel().Insert(ctx, record)
	})
	return uint64(id), err
}

func insertAssetVersionWithRetry(ctx context.Context, assetID uint64, req SaveVersionRequest, now time.Time) (uint64, error) {
	var lastErr error
	for attempt := 0; attempt < 5; attempt++ {
		versionNumber := nextVersion(ctx, assetID)
		requestID := strings.TrimSpace(req.RequestID)
		nodeKey := strings.TrimSpace(req.NodeKey)
		content := jsonText(EnsureDocument(req.Content, req.Kind))
		record := map[string]any{
			"asset_id":    assetID,
			"run_id":      req.RunID,
			"node_run_id": req.NodeRunID,
			"release_id":  req.ReleaseID,
			"request_id":  requestID,
			"node_key":    nodeKey,
			"source":      jsonText(versionSource(req)),
			"version":     versionNumber,
			"content":     content,
			"created_at":  now,
			"updated_at":  now,
		}
		versionID, insertErr := insertAssetVersion(ctx, record)
		if versionID > 0 {
			return versionID, nil
		}
		if existing := assetmodel.NewVersionModel().Find(ctx, map[string]any{
			"asset_id": assetID,
			"version":  versionNumber,
		}); existing != nil {
			if existing.RequestID == requestID && existing.NodeKey == nodeKey && existing.Content == content {
				return existing.ID, nil
			}
			lastErr = fmt.Errorf("资产版本号 %d 已被并发占用", versionNumber)
		} else if insertErr != nil {
			return 0, fmt.Errorf("创建资产版本失败: %w", insertErr)
		} else {
			lastErr = fmt.Errorf("创建资产版本失败")
		}
		wait := time.NewTimer(time.Duration(attempt+1) * 20 * time.Millisecond)
		select {
		case <-ctx.Done():
			wait.Stop()
			return 0, ctx.Err()
		case <-wait.C:
		}
	}
	return 0, lastErr
}

func findSavedVersion(ctx context.Context, assetID uint64, requestID string, nodeKey string) *assetmodel.Version {
	requestID = strings.TrimSpace(requestID)
	nodeKey = strings.TrimSpace(nodeKey)
	if assetID == 0 || requestID == "" {
		return nil
	}
	filter := map[string]any{
		"asset_id":   assetID,
		"request_id": requestID,
	}
	if nodeKey != "" {
		filter["node_key"] = nodeKey
	}
	return assetmodel.NewVersionModel().Find(ctx, filter)
}

func versionSource(req SaveVersionRequest) map[string]any {
	source := make(map[string]any, len(req.Source)+12)
	for key, value := range req.Source {
		source[key] = value
	}
	source["type"] = req.SourceType
	source["id"] = req.SourceID
	source["name"] = req.SourceName
	source["project_id"] = req.ProjectID
	source["body_id"] = req.BodyID
	source["team_id"] = req.TeamID
	source["flow_id"] = req.FlowID
	source["asset_cate_id"] = req.AssetCateID
	source["collection_id"] = req.CollectionID
	source["run_id"] = req.RunID
	source["node_run_id"] = req.NodeRunID
	source["release_id"] = req.ReleaseID
	source["request_id"] = strings.TrimSpace(req.RequestID)
	source["node_key"] = req.NodeKey
	return source
}

func insertAssetVersion(ctx context.Context, record map[string]any) (uint64, error) {
	id, err := dbop.Insert(func() int64 {
		return assetmodel.NewVersionModel().Insert(ctx, record)
	})
	return uint64(id), err
}

func contentText(raw any) string {
	switch value := raw.(type) {
	case nil:
		return ""
	case string:
		return strings.TrimSpace(value)
	case map[string]any:
		for _, key := range []string{"text", "content", "body", "result", "url", "image", "video", "audio", "file", "finalOutput"} {
			if text, ok := value[key].(string); ok && strings.TrimSpace(text) != "" {
				return strings.TrimSpace(text)
			}
		}
		for _, key := range []string{"images", "videos", "audios", "files"} {
			if list, ok := value[key].([]any); ok && len(list) > 0 {
				if text, ok := list[0].(string); ok && strings.TrimSpace(text) != "" {
					return strings.TrimSpace(text)
				}
			}
		}
		content, _ := json.MarshalIndent(value, "", "  ")
		return string(content)
	default:
		content, _ := json.MarshalIndent(value, "", "  ")
		return string(content)
	}
}

func isURL(text string) bool {
	return strings.HasPrefix(text, "http://") || strings.HasPrefix(text, "https://") || strings.HasPrefix(text, "/") || strings.HasPrefix(text, "data:")
}

func jsonText(raw any) string {
	content, err := json.Marshal(raw)
	if err != nil {
		return "{}"
	}
	return string(content)
}

func jsonValue(text string) any {
	if strings.TrimSpace(text) == "" {
		return nil
	}
	var result any
	if err := json.Unmarshal([]byte(text), &result); err != nil {
		return text
	}
	return result
}
