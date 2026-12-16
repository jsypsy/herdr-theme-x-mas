# herdr-xmas

[herdr](https://herdr.dev) 앱을 크리스마스 테마로 바꾼다. (Windows, herdr 0.1.18에서 확인. macOS는 아직 확인하지 못했다)

![데모](docs/demo.webp)

![미리보기](docs/preview.png)

마을 배경, 깜빡이는 전구 줄, 사이드바 뒤와 창 앞으로 내리는 눈, 산타 모자 로고, 상태바 CPU/MEM.
상태바에서는 산타 썰매가 달리고(루돌프 수 = 일하는 에이전트 수), 안 보는 사이에 끝난 작업은 트리 옆에 선물로 쌓인다. 선물을 누르면 그 에이전트로 이동한다. 크리스마스 D-day도 나온다.
기본 `main` 레이아웃은 그대로 두고 `christmas` 레이아웃을 추가한다. `Ctrl+Shift+L`로 오간다.

## 설치

```
/plugin marketplace add https://github.com/jsypsy/herdr-theme-x-mas.git
/plugin install herdr-xmas@herdr-theme-x-mas
/reload-plugins
/herdr-xmas:setup
```

| 명령 | 설치되는 것 |
|---|---|
| `/herdr-xmas:setup` | 테마 |
| `/herdr-xmas:setup statusline` | + Claude Code 상태줄 HUD (모델, Effort, 컨텍스트, 7일/5시간 한도, Fable 등 모델별 한도) |

HUD는 모델별 한도를 읽으려고 로그인 토큰으로 Anthropic 사용량 API를 3분마다 부른다. 원치 않으면 `~/.claude/statusline-xmas.js`의 `SHOW_MODEL_LIMITS`를 `false`로 바꾼다.

제거: `/herdr-xmas:remove`

## 알아 둘 점

- herdr를 며칠씩 켜 두면 눈이 끊길 수 있다. herdr 창을 껐다 켜면 된다.
- 설치, CPU/MEM, 상태줄 HUD에 Node.js가 필요하다.

배경 그림은 Google Gemini로 생성했다.

## 라이선스

[Apache License 2.0](LICENSE). `xmas-spaces`, `xmas-agents`, `xmas-files`, `xmas-changes`, `xmas-chrome`, `sys-meter` mod와 `christmas` 레이아웃은 herdr 앱(Apache 2.0)의 기본 mod와 레이아웃을 수정한 것이다.
