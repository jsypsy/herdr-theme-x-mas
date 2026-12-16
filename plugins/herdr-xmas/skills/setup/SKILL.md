---
description: herdr 앱에 크리스마스 테마를 설치하거나 최신 버전으로 갱신한다
argument-hint: "[statusline]"
disable-model-invocation: true
allowed-tools: Bash(node "${CLAUDE_PLUGIN_ROOT}/kit/install.mjs"*)
---

아래 명령을 한 번 실행한다. 사용자가 `statusline` 이나 `limits` 를 적었을 때만 뒤에 ` statusline` 을 붙인다. 적지 않았으면 붙이지 않는다.

```
node "${CLAUDE_PLUGIN_ROOT}/kit/install.mjs"
```

사용자가 적은 옵션: $ARGUMENTS

- `statusline`: Claude Code 상태줄 HUD 도 설치한다. HUD 는 로그인 토큰으로 Anthropic 사용량 API 를 부르므로, 설치했으면 이 점과 끄는 방법(스크립트가 출력한다)도 알린다.

끝나면 결과를 짧게 알린다. 실패하면 출력된 오류를 그대로 보여 주고 다른 방법으로 설치하려 하지 않는다. `node` 가 없으면 Node.js 를 설치한 뒤 다시 실행하라고 안내한다.
