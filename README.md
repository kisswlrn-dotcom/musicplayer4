# React 감성 음악 플레이어 🎵🌃

## 프로젝트 소개

이 프로젝트는 **React**로 만든 개인 감성 음악 플레이어입니다.

- 스파이더맨 분위기 감성 테마
- 배경 사진 강조, 플레이어는 투명하게 디자인
- 재생/일시정지 버튼, 이전/다음 곡 버튼, 클릭 가능한 재생목록

---

## 주요 기능

- **재생목록 관리**: 타이틀과 파일명을 분리하여 깔끔하게 표시
- **Play/Pause 토글**: 버튼 상태 실시간 업데이트
- **Prev/Next 버튼**: 곡 이동 가능
- **볼륨 조절**: 곡별 볼륨 지정 가능
- **감성 UI**: 완전 투명 플레이어, 반투명 버튼, hover/active 효과

---

## 설치 방법

1. 레포지토리 클론

```bash
git clone <레포지토리 URL>
cd <프로젝트 폴더>
```

2. 의존성 설치

```bash
npm install
```

3. 개발 서버 실행

```bash
npm run dev
```

4. 브라우저에서 `http://localhost:5173` 접속

---

## 폴더 구조

```
public/
 └─ assets/
     ├─ charlie_puth_dangerously.mp3
     ├─ music2.mp3
     └─ music3.mp3
src/
 ├─ App.jsx
 └─ App.css
```

- 음악 파일은 **public/assets** 폴더 안에 위치해야 함
- App.jsx에서 playlist 배열을 통해 곡과 타이틀 관리

---

## 사용 기술

- React 18
- React Hooks: useState, useRef
- CSS Flexbox 및 투명/감성 UI 스타일링

---

## 화면 구성

- **배경**: 전체 배경 이미지 강조
- **플레이어**: 중앙 정렬, 투명 배경, 버튼 및 재생목록
- **재생목록**: Hover 시 강조, 현재 재생 중인 곡 표시

---

## 추가 개선 아이디어

- BPM에 따라 배경 흔들림 효과
- Night / Rain / Fog 테마 애니메이션
- 곡별 커버 이미지 표시
- 모바일 반응형 레이아웃 지원

---

## 라이선스

MIT
