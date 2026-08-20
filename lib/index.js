import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "异味去除";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "odor_removal",
    description: "异味去除：按参数精确计算，返回明确建议。",
    parameters: {"source":{"type":"string","description":"异味来源：冰箱/厨房油烟/卫生间/新家具/宠物异味，默认冰箱"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const source = a.source || "冰箱";
  const t = { "冰箱": "小苏打/活性炭盒，每月换", "厨房油烟": "柠檬水擦拭+通风，定期清洗烟机滤网", "卫生间": "通风+除湿，小苏打撒地漏", "新家具": "通风3个月+活性炭/空气净化器（甲醛）", "宠物异味": "消毒除味剂+勤洗窝垫" }[source] || "通风为主";
  return { output: { source, method: t, note: "去味原则：先除源再除味。甲醛靠通风（挥发期3-15年），活性炭需勤换。" } };
})(args),
  }));
}

export { apply, inject, name };
