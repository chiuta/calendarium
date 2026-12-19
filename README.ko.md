# CALENDARIUM

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · **한국어** · [中文](README.zh.md)

버전: 0.2.1 · 마지막 업데이트: 2026-11-22

🌐 https://calendarium.chiuta.ro

> 세계 달력의 아틀라스이자 변환기이며, 달력마다 플러그인이 하나씩 있습니다.

Trade-free: 추적 없음, 광고 없음, 계정 없음, 오프라인으로 작동합니다.

## 상태

알파 버전이지만 사용할 수 있습니다. 변환기, 월 보기, 루마니아 날짜 메모, 아틀라스가 하나의 `index.html` 파일에서 작동합니다(서버 없이 오프라인으로 열 수 있습니다). 11개의 달력이 테스트와 함께 플러그인으로 구현되어 있으며, 제한 사항은 아래에 나와 있습니다.

## 기능

- 아무 달력에서나 날짜를 입력하면 다른 모든 달력에서 같은 날을 볼 수 있습니다: 그레고리력, 율리우스력, 개정 율리우스력(Milanković), 히브리력, 히즈라력(표 방식), 페르시아력(태양 히즈라력), 콥트력, 에티오피아력, 중국 태음태양력(윤달 포함), 마야력(장기력, Tzolk’in, Haab’), 화성 솔 날짜.
- 율리우스일, 수정 율리우스일, 요일, ISO 주, 연중 일수, 1970-01-01 이후 경과 일수.
- 각 날짜 아래에 두 번째 달력을 보여 주는 월 보기입니다. 날짜를 클릭하면 변환됩니다.
- 루마니아 관련 메모: 구식 / 신식과 일수 차이, 옛 왕국에서의 1919년 전환, 트란실바니아·바나트·부코비나에 관한 메모, 서방 부활절과 정교회 부활절.
- 선택한 연도의 중국 절기와 새해, 그리고 `data/calendars/*.json`으로 구축한 달력 아틀라스.
- 8개 언어 인터페이스, 어두운 테마와 밝은 테마, 키보드 접근성 지원. 네트워크 없음, 추적 없음.
- 앱으로 설치할 수 있으며 HTTPS로 제공될 때 첫 방문 후 오프라인에서 사용할 수 있습니다(service worker가 페이지를 보관하며, 그 밖의 것은 저장되거나 전송되지 않습니다). 내려받은 파일에서 열어도 설치 없이 똑같이 작동합니다.

## 작동 방식

- `plugins/<id>.js`: 달력마다 하나의 ES 모듈(`toJD`, `fromJD`, `format`, `fields`)이 있으며, 규약은 `CONTRIBUTING.md`에 설명되어 있습니다.
- `src/engine.mjs`는 순수한 로직(DOM 없음)이고, `src/ui.js`, `src/i18n.mjs`, `src/app.css`가 인터페이스를 담당합니다.
- `node scripts/build.mjs`는 모든 것을 하나의 `index.html`로 조립합니다(`--check`는 그것이 `src/`와 일치하는지 검증합니다).
- `npm test`는 테스트를 실행합니다. 긴 범위에서의 왕복 변환, 알려진 역사적 날짜, 범위 밖 보호 장치를 확인합니다. 개발에는 Node.js 24 이상이 필요하며, 페이지 자체에는 ES2017을 지원하는 브라우저만 있으면 됩니다.
- `manifest.webmanifest`, `sw.js`, 아이콘은 공유 키트(`src/app.json`의 `pwa`)를 통해 `node scripts/build.mjs`가 생성합니다. `--check`는 이것들도 검증하고, `npm test`는 매니페스트, service worker 버전, CSP가 페이지와 일치하는지 확인합니다.

## 제한 사항, 솔직하게 말씀드립니다

- 히즈라력은 표 방식(산술식)입니다. 관측식 달력이나 Umm al-Qura 달력과는 1–2일 차이가 날 수 있습니다. 히즈라 1년 이전에는 결과를 제공하지 않습니다.
- 페르시아력은 그레고리력 1001–2999년에 대해 천문학적으로 계산합니다(Meeus 방식의 춘분, 테헤란 정오). 이 범위 밖에서는 결과를 제공하지 않습니다.
- 중국 달력은 베이징 시간(1929년 이전에는 지방 평균시)을 사용하며, 26개의 새해 날짜(1984–2034)와 21개의 윤달(1984–2039)에 대해 검증되었습니다. 1645년 이전은 공식 역사가 아니라 소급 확장입니다. 그레고리력 −1999년부터 3000년 범위 밖에서는 결과를 제공하지 않습니다.
- 마야력은 GMT 상관관계(584283)를 사용합니다. 문헌에는 다른 상관관계도 있습니다. 히브리력은 산술식입니다(1년부터).
- 화성 솔 날짜는 선택한 날짜의 00:00 UT 기준으로 표시됩니다. ΔT는 다항식으로 근사합니다(1600–2100년에는 오차가 1분 미만이며, 이 범위 밖에서는 불확실성이 커집니다).
- 루마니아 밖에서 그레고리력을 채택한 날짜는 포함되어 있지 않습니다. “미확인”으로 표시된 날짜는 1차 자료로 확인해야 합니다.

## 5분 만에 기여하기

1. 이 저장소를 포크합니다.
2. `data/calendars/example.json`을 `data/calendars/`에 복사하고 수정합니다.
3. `python scripts/validate.py`를 실행합니다.
4. 풀 리퀘스트를 엽니다. 데이터 기여에는 코딩이 필요하지 않습니다.
5. 달력을 추가하려면 `plugins/<id>.js`와 그 테스트를 작성한 다음 `npm test`와 `node scripts/build.mjs`를 실행합니다(`CONTRIBUTING.md` 참조).

## 처음 시작하기 좋은 이슈

바로 시작할 수 있는 작업은 `ISSUES_GOOD_FIRST.md`를 참조하십시오.

## 라이선스

코드: Apache-2.0. 기여된 데이터: 출처를 밝혀 주십시오. 파일에 달리 명시되어 있지 않은 한 같은 라이선스로 공개됩니다.

## 후원

이 프로젝트가 유용하다면 [커피 한 잔을 사 주실](https://buymeacoffee.com/echo.of.the.strings) 수 있습니다.

## 기여자

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

풀 리퀘스트에 `@all-contributors please add @you for data`라고 적어 자신을 추가하십시오.
