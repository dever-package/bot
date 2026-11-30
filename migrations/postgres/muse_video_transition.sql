\set ON_ERROR_STOP on
\set VERBOSITY terse
\set provider :prefix bot_energon_provider
\set service :prefix bot_energon_service
\set endpoint :prefix bot_energon_service_endpoint
\set param :prefix bot_energon_param
\set option :prefix bot_energon_param_option
\set binding :prefix bot_energon_service_param

\if :{?apply}
\else
  \set apply off
\endif
\if :apply
  BEGIN ISOLATION LEVEL REPEATABLE READ;
  \set plan ''
\else
  BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY;
  \set plan 'EXPLAIN (COSTS OFF)'
\endif

SELECT s.id AS service_id FROM :"service" s
JOIN :"provider" p ON p.id = s.provider_id
JOIN :"endpoint" e ON e.service_id = s.id
WHERE p.name = 'Muse' AND p.protocol = 'openai' AND s.name = 'Muse Video' AND s.type = 'video'
  AND e.api = 'muse-video' AND e.interface_type = 'model' AND e.param_mode = 'all'
  AND p.status = 1 AND s.status = 1 AND e.status = 1
\gset
SELECT id AS mode_id FROM :"param" WHERE key = 'referenceMode' AND type = 'option' AND status = 1
\gset
SELECT b.id AS images_id FROM :"binding" b JOIN :"param" p ON p.id = b.param_id
WHERE b.service_id = :service_id AND b.key = 'images' AND p.key = 'images' AND b.status = 1
  AND (b.active_when_param_id = 0 OR (b.active_when_param_id = :mode_id AND b.active_when_value = 'references'))
\gset
SELECT f.id AS first_id, l.id AS last_id FROM :"param" f CROSS JOIN :"param" l
WHERE f.key = 'firstFrame' AND l.key = 'lastFrame' AND f.type = 'file' AND l.type = 'file'
  AND f.status = 1 AND l.status = 1 AND NOT EXISTS (
    SELECT 1 FROM :"binding" WHERE service_id = :service_id AND
      ((key = 'first_frame' AND param_id <> f.id) OR (key = 'last_frame' AND param_id <> l.id)))
\gset

:plan INSERT INTO :"option" (param_id, value, name, sort)
SELECT :mode_id, 'transition', '自然转场（尾图引导）', 3
WHERE NOT EXISTS (SELECT 1 FROM :"option" WHERE param_id = :mode_id AND value = 'transition'
                  AND name = '自然转场（尾图引导）' AND sort = 3)
ON CONFLICT (param_id, value) DO UPDATE SET name = EXCLUDED.name, sort = EXCLUDED.sort;

:plan UPDATE :"binding" SET active_when_param_id = :mode_id, active_when_value = 'references'
WHERE id = :images_id AND (active_when_param_id, active_when_value) IS DISTINCT FROM (:mode_id, 'references');

:plan INSERT INTO :"binding" (service_id, param_id, key, active_when_param_id, active_when_value,
                              param_rule, mapping, file_value_format, sort, created_at)
SELECT :service_id, p.id, frames.native_key, :mode_id, 'transition', 3, '[1]', 'data_url', p.sort, now()
FROM (VALUES (:first_id, 'first_frame'), (:last_id, 'last_frame')) AS frames(param_id, native_key)
JOIN :"param" p ON p.id = frames.param_id
WHERE NOT EXISTS (SELECT 1 FROM :"binding" WHERE service_id = :service_id AND param_id = p.id
                  AND key = frames.native_key AND active_when_param_id = :mode_id AND active_when_value = 'transition'
                  AND param_rule = 3 AND mapping = '[1]' AND file_value_format = 'data_url' AND status = 1)
ON CONFLICT (service_id, param_id, key) DO UPDATE SET active_when_param_id = EXCLUDED.active_when_param_id,
  active_when_value = EXCLUDED.active_when_value, param_rule = EXCLUDED.param_rule, mapping = EXCLUDED.mapping,
  file_value_format = EXCLUDED.file_value_format, status = 1;

SELECT :service_id AS service_id, p.key AS input, b.key AS native_field, b.active_when_value AS mode,
       b.param_rule, b.file_value_format
FROM :"binding" b JOIN :"param" p ON p.id = b.param_id
WHERE b.service_id = :service_id AND b.key IN ('images', 'first_frame', 'last_frame') ORDER BY b.sort;
SELECT value, name, sort FROM :"option" WHERE param_id = :mode_id AND value IN ('references', 'transition') ORDER BY sort;
COMMIT;
