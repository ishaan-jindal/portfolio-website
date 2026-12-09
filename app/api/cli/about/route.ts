import { NextRequest, NextResponse } from "next/server";
import { isTerminalClient } from "@/app/lib/is-cli";
import { getSkills } from "@/app/lib/skills";
import { banner, heading, accent, muted, bullet, nav, c } from "../../cli/render";

export function GET(req: NextRequest) {
  if (!isTerminalClient(req.headers.get("user-agent"))) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  const skills = getSkills();

  const body = [
    "",
    banner(),
    heading("About"),
    "",
    `  ${c.white}I build terminal tools, mobile apps, web experiments,${c.reset}`,
    `  ${c.white}and the infrastructure behind them.${c.reset}`,
    "",
    `  ${muted("Most of what I make ends up open source.")}`,
    `  ${muted("Currently in my systems-programming training arc, supervised by a black cat.")}`,
    "",
    heading("Skills"),
    "",
    ...skills.flatMap((s) => [
      `  ${accent(s.label)}`,
      `  ${c.white}${s.items.join(" · ")}${c.reset}`,
      "",
    ]),
    heading("How I work"),
    "",
    bullet("I build things end to end, from interface to infrastructure"),
    bullet("I prefer structured systems, reproducible deploys, and design that earns its place"),
    bullet("I ship tools that feel simple, efficient, and intentional"),
    bullet("I stay curious: terminals, browsers, phones, whatever the idea needs"),
    nav(),
  ].join("\n");

  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
