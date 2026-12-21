# Academic Homepage Template

GitHub Pages(Jekyll)로 운영하는 연구자용 홈페이지 템플릿입니다.
내용은 `_data/data.yml` 한 파일만 고치면 됩니다.

## 1. 홈페이지 만들기 (처음 한 번)

1. GitHub에 로그인한 뒤 새 저장소(New repository)를 만듭니다.
   저장소 이름은 반드시 **`아이디.github.io`** 로 합니다 (예: `janedoe.github.io`). Public으로 만듭니다.
2. 저장소 화면에서 **Add file → Upload files** 를 누르고, 이 폴더 안의 파일과 폴더를 **모두** 끌어다 놓은 뒤 **Commit changes** 를 누릅니다.
3. 저장소의 **Settings → Pages** 에서 Source를 **Deploy from a branch**, Branch를 **main / (root)** 로 정하고 Save 합니다.
4. 1~2분 뒤 **https://아이디.github.io** 에 홈페이지가 열립니다.

## 2. 내 정보로 바꾸기

- `_config.yml` : `title`, `description`, `url` 을 본인 것으로 바꿉니다.
- `_data/data.yml` : 이름, 소속, 연락처, 논문, 발표, 강의, 연구과제를 입력합니다. 예시 항목을 복사해서 고치면 됩니다.
- `assets/images/profile.png` : 본인 사진(정사각형 권장)으로 바꿉니다. 파일 이름이 다르면 `data.yml`의 `avatar` 도 바꿉니다.

### data.yml 작성 요령
- 들여쓰기(띄어쓰기)를 예시와 똑같이 맞춥니다. 탭 문자는 쓰지 않습니다.
- 제목에 콜론(:)이 들어가면 큰따옴표로 감쌉니다. 예: `title: "Title: Subtitle"`
- 저자 목록의 본인 이름(`sidebar > name`)은 자동으로 굵게 표시됩니다. 교신저자는 이름 뒤에 `*` 를 붙입니다.
- `index:` 에 `KCI`, `SSCI`, `A&HCI`, `SCIE`, `SCOPUS` 를 적으면 학술지 옆에 색인 배지가 나옵니다 (여러 개는 띄어쓰기).
- `topics:` 는 `publications > filters` 의 `key` 와 맞추면 주제 필터 버튼으로 걸러 볼 수 있습니다.
- 쓰지 않는 섹션(예: `invited_talks`)은 통째로 지우면 화면과 메뉴에서 사라집니다.

## 3. 수정 후 반영
GitHub에서 파일을 고치고 **Commit changes** 를 누르면 1~2분 뒤 반영됩니다. 바로 안 보이면 브라우저에서 강력 새로고침(Mac: Cmd+Shift+R, Windows: Ctrl+F5) 합니다.

## 포함된 파일
```
_config.yml              사이트 설정
_data/data.yml           모든 내용 (이 파일만 고치면 됨)
index.html               섹션 순서
_layouts/default.html    전체 틀
_includes/*.html         각 섹션 템플릿
assets/css/site.css      디자인
assets/js/site.js        논문 필터·검색, 발표 "Show all"
assets/images/           프로필 사진
assets/plugins/font-awesome/  아이콘 (Font Awesome Free, 라이선스 포함)
```

---
**English (short):** Create a repo named `username.github.io`, upload everything in this folder, enable GitHub Pages (Settings → Pages → Deploy from branch `main`), then edit `_data/data.yml`, `_config.yml`, and `assets/images/profile.png`.
