import type { SpeechSettings } from "./space-storyboard-material";

const styles = ["自然口语", "平稳阅读", "知识讲解", "专业主持", "情绪参考", "自定义"];

export function SpeechControls({ title, value = {}, inherited = "继承上级", onChange }: {
  title: string;
  value?: SpeechSettings;
  inherited?: string;
  onChange: (next?: SpeechSettings) => void;
}) {
  function change(patch: SpeechSettings) {
    const next = { ...value, ...patch };
    if (!next.style) delete next.style;
    if (!next.instructions) delete next.instructions;
    if (!next.rate) delete next.rate;
    onChange(Object.keys(next).length ? next : undefined);
  }
  return (
    <details className="nodrag nopan ws-storyboard-setting-wide ws-speech-options">
      <summary>{title} · {value.style || inherited}{value.rate ? ' · ' + value.rate + ' 倍' : ''}</summary>
      <label>说话方式
        <select value={value.style || ""} onChange={(event) => change({ style: event.target.value })}>
          <option value="">{inherited}</option>
          {styles.map((name) => <option key={name}>{name}</option>)}
        </select>
      </label>
      <label>语速
        <select value={value.rate ?? ""} onChange={(event) => change({ rate: Number(event.target.value) })}>
          <option value="">{inherited === "继承上级" ? inherited : "原速"}</option>
          {Array.from({ length: 31 }, (_, index) => (10 + index) / 20).map((rate) => (
            <option key={rate} value={rate}>{rate} 倍</option>
          ))}
        </select>
      </label>
      <label>表达要求
        <input value={value.instructions || ""} placeholder={value.style === "自定义" ? "请填写具体表达要求" : "选填，例如句尾轻一点"}
          onChange={(event) => change({ instructions: event.target.value })} />
      </label>
    </details>
  );
}
