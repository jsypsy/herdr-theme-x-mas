import { View, div, svg } from "gpui-kit";
import { props, checking } from "herdr";

// 눈송이 하나. 작은 투명 오버레이 창 안에서 위에서 아래로 dist 만큼 내려온다.
// 출발/도착을 실제 시각(startAt, startAt + dur)으로 받는다.
// - 창이 늦게 떴으면 그만큼 내려간 자리에서 시작한다.
// - 자기 구간(출발~도착) 동안에만 보인다. 그래서 앞뒤 창이 겹쳐 떠 있어도 화면에는 눈송이가 하나만 보인다.
export default class XmasFlake extends View {
  init(_props, cx) {
    this.goAt = null;
    this.phase = 0; // 0: 출발 전, 1: 내려오는 중, 2: 도착 후
    if (checking()) return;
    // 타이머는 필요한 세 순간에만 한 번씩 (계속 도는 타이머는 창 수십 개에서 초당 수천 번 실행돼 부담이 쌓인다)
    // 1) 첫 화면을 그린 뒤 움직임 시작
    cx.timer.after(30, (cx) => {
      const p = props() ?? {};
      const now = Date.now();
      this.goAt = now;
      const startAt = p.startAt ?? now;
      // 도착 후 TAIL 만큼 더 보이게 해서, 다음 눈송이가 나타나기 전 한 프레임 틈을 메운다
      const TAIL = 25;
      const endAt = startAt + (p.dur ?? 1000) + TAIL;
      this.phase = now < startAt ? 0 : now < endAt ? 1 : 2;
      cx.notify();
      // 2) 출발 시각에 보이기
      if (this.phase === 0) cx.timer.after(startAt - now, (cx) => { this.phase = 1; cx.notify(); });
      // 3) 도착 시각에 숨기기
      if (this.phase < 2) cx.timer.after(endAt - now, (cx) => { this.phase = 2; cx.notify(); });
    });
  }

  render() {
    const p = props() ?? {};
    const s = p.size ?? 5;
    const dist = p.dist ?? 30;
    const dur = Math.max(1, p.dur ?? 1000);
    const startAt = p.startAt ?? Date.now();
    const posAt = (t) => Math.min(1, Math.max(0, (t - startAt) / dur)) * dist;

    let top, motion;
    if (this.goAt === null) {
      top = posAt(Date.now());
      motion = 0;
    } else {
      top = dist;
      const from = Math.max(this.goAt, startAt);
      motion = { duration: Math.max(16, startAt + dur - from), delay: Math.max(0, startAt - this.goAt), easing: "linear" };
    }
    const visible = this.phase === 1;

    const flake = p.star
      // 눈 결정 모양
      ? svg("mods/xmas-flake/flake.svg").size(s * 2 + 4).text_color("#ffffff").left(Math.max(0, (p.w ?? 10) / 2 - s - 2))
      // 동그란 눈송이
      : div().size(s).rounded_full().bg("#ffffff").left(Math.max(0, (p.w ?? 10) / 2 - s / 2));
    return div().size_full().relative()
      .child(flake.id("flake").absolute().top(top).opacity(visible ? (p.alpha ?? 0.9) : 0).transition("top", motion));
  }
}
