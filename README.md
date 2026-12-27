<div align="center">

<img src="docs/images/cover.png" alt="AI가 답을 주는 시대, 스스로 생각하는 힘을 키우다 - 텍스톡" width="100%" />

# 텍스톡 (textalk)

**10대를 위한 논리적 언어습관 형성 서비스**

[서비스 바로가기](https://textalk.vercel.app) · [시연 영상](https://youtube.com/shorts/ffZBDwhduno?feature=share) · [백엔드 저장소](https://github.com/GDG-Growthon/Backend-part)

</div>

## 목차

1. [프로젝트 소개](#프로젝트-소개)
2. [시연 영상](#시연-영상)
3. [주요 기능](#주요-기능)
4. [기술 스택](#기술-스택)
5. [시스템 아키텍처](#시스템-아키텍처)
6. [실행 방법](#실행-방법)
7. [폴더 구조](#폴더-구조)

## 프로젝트 소개

텍스톡은 AI가 생각을 대신 완성해 주는 서비스가 아니라, 스스로 생각하고 그 생각을 말과 글로 표현하는 힘을 길러 주는 학습 서비스입니다.

매일 한 문장을 5단계로 학습하고, 학습을 마치면 단계별 AI 피드백을 받습니다. 주간·월간 테스트로 다시 점검하고, 월간 레포트로 한 달 동안의 변화를 확인할 수 있습니다.

## 시연 영상

[YouTube에서 시연 영상 보기](https://youtube.com/shorts/ffZBDwhduno?feature=share)

## 주요 기능

### 1. 오늘의 문장 학습

하루에 한 문장씩, 문장에 대한 내 생각을 5단계로 완성합니다.

| 단계 | 이름 | 하는 일 |
| :---: | --- | --- |
| STEP&nbsp;1 | 주제 이해하기 | 초등학생도 이해할 수 있도록 문장을 내 말로 쉽게 풀어 씁니다. |
| STEP&nbsp;2 | 스스로 질문하고 답하기 | 내 생각에 질문을 던지고 답합니다. 질문은 직접 만들거나 질문 보기에서 고를 수 있습니다. |
| STEP&nbsp;3 | 직접 설명해보기 | AI가 앞의 답변을 읽고 만든 역질문에 답하며 생각의 허점을 점검합니다. |
| STEP&nbsp;4 | 생각 구조화하기 | 지금까지의 생각을 핵심 주장, 이유, 경험 또는 사례로 정리합니다. |
| STEP&nbsp;5 | 내 생각 표현하기 | 1분 말하기와 5문장 작문 중 하나를 골라 최종 정리합니다. 말하기는 음성을 글자로 바꿔 주고, 바뀐 글은 제출 전에 고칠 수 있습니다. |

<table>
  <tr>
    <th>홈</th>
    <th>STEP 1</th>
    <th>STEP 2</th>
  </tr>
  <tr>
    <td><img src="docs/images/home.png" alt="홈 화면" width="240" /></td>
    <td><img src="docs/images/step1.png" alt="STEP 1 주제 이해하기 화면" width="240" /></td>
    <td><img src="docs/images/step2.png" alt="STEP 2 스스로 질문하고 답하기 화면" width="240" /></td>
  </tr>
  <tr>
    <th>STEP 3</th>
    <th>STEP 4</th>
    <th>STEP 5</th>
  </tr>
  <tr>
    <td><img src="docs/images/step3.png" alt="STEP 3 직접 설명해보기 화면" width="240" /></td>
    <td><img src="docs/images/step4.png" alt="STEP 4 생각 구조화하기 화면" width="240" /></td>
    <td><img src="docs/images/step5.png" alt="STEP 5 내 생각 표현하기 화면" width="240" /></td>
  </tr>
</table>

### 2. AI 피드백

학습을 마치면 STEP 2~5를 단계별로 평가해 '잘한 점' 또는 '개선할 점'과 코멘트를 보여 줍니다. 단계의 목적이 다르기 때문에 평가 기준도 다릅니다.

| 단계 | 평가 기준 | 살펴보는 점 |
| :---: | --- | --- |
| STEP&nbsp;2 | 비판적 사고 표준 | 명확성과 논리성, 생각의 깊이와 넓이 |
| STEP&nbsp;3 | 파인만 기법 | 쉬운 설명, 논리의 빈틈, 예외에 대한 방어 |
| STEP&nbsp;4 | PREP 프레임워크 (P-R-E) | 주장, 이유, 사례의 연결 |
| STEP&nbsp;5 | PREP 프레임워크 (P-R-E-P), 커뮤니케이션 7원칙 | 명확하고 간결한 표현, 구체성과 일관성, 결론의 완결성 |

<img src="docs/images/feedback.png" alt="AI 피드백 화면" width="240" />

### 3. 주간 · 월간 테스트

오늘의 문장 학습과 같은 5단계로 진행하며, 목적에 따라 문장과 도움의 정도가 달라집니다.

| 구분 | 주간 테스트 | 월간 테스트 |
| --- | --- | --- |
| **목적** | 복습과 개선 | 사고력과 표현력 종합 점검 |
| **시행** | 매주 일요일 | 매월 27일 |
| **문장** | 그 주에 학습한 문장 중 보완할 점이 가장 많았던 문장 | 사회적, 철학적 딜레마를 다루는 더 어려운 문장 |
| **특징** | 처음 학습했을 때의 결과와 단계별로 비교합니다. | 작성 TIP과 질문 보기 없이 진행하고, STEP 4도 정해진 틀 없이 씁니다. |

### 4. 학습기록

캘린더에서 학습한 날과 테스트를 본 날을 확인합니다. 날짜를 누르면 그날의 기록이 나오고, 기록마다 내가 쓴 답변과 AI 피드백을 다시 볼 수 있습니다.

### 5. 월간 레포트

한 달 동안의 학습과 테스트 결과를 모아 보여 줍니다.

- **많이 쓴 어휘**: 그 달에 자주 쓴 단어와 횟수
- **오늘의 문장**: 학습 횟수, 최장 연속 학습일, 잘한 점과 개선할 점이 많았던 단계
- **주간 테스트**: '개선할 점'에서 '잘한 점'으로 바뀐 비율과 주차별 비교
- **월간 테스트**: 단계별 결과와 AI 코멘트

<table>
  <tr>
    <th>학습기록</th>
    <th>월간 레포트</th>
    <th>주간 테스트 결과</th>
  </tr>
  <tr>
    <td><img src="docs/images/history.png" alt="학습기록 캘린더 화면" width="240" /></td>
    <td><img src="docs/images/report.png" alt="월간 레포트 화면" width="240" /></td>
    <td><img src="docs/images/report-weekly.png" alt="월간 레포트의 주간 테스트 결과 화면" width="240" /></td>
  </tr>
</table>

> 화면 이미지는 예시 데이터로 캡처했습니다.

## 기술 스택

### Frontend

| 구분 | 기술 |
| --- | --- |
| 언어 | TypeScript |
| 프레임워크 | React |
| 빌드 | Vite |
| 라우팅 | React Router |
| 상태 관리 | Zustand |
| 서버 통신 | Axios |
| 스타일 | styled-components, CSS Modules |
| 배포 | Vercel |

### Backend

| 구분 | 기술 |
| --- | --- |
| 언어 | Java |
| 프레임워크 | Spring Boot |
| 빌드 | Gradle |
| DB | MySQL |
| AI | Google Gemini API |
| 배포 | Railway |

## 시스템 아키텍처

<img src="docs/images/architecture.png" alt="텍스톡 시스템 아키텍처" width="100%" />

## 실행 방법

Node.js 22.22 이상과 npm이 필요합니다.

```bash
# 1. 저장소 받기
git clone https://github.com/GDG-Growthon/Frontend-part.git
cd Frontend-part

# 2. 패키지 설치
npm install

# 3. 환경변수 파일 만들기
cp .env.example .env

# 4. 개발 서버 실행
npm run dev
```

3번에서 만든 `.env`에 백엔드 서버 주소를 끝의 `/` 없이 넣어 주세요.

| 이름 | 설명 |
| --- | --- |
| `VITE_API_BASE_URL` | 백엔드 서버 주소 |

실행한 뒤 http://localhost:5173 으로 접속합니다. 구글 로그인이 이 주소로 돌아오기 때문에 포트를 바꾸면 로그인이 되지 않습니다.

| 명령어 | 설명 |
| --- | --- |
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 타입 검사 후 배포용 빌드 |
| `npm run lint` | ESLint 코드 검사 |
| `npm run preview` | 빌드 결과 미리보기 |

## 폴더 구조

```
src
├── api          # Axios 인스턴스와 API 요청 함수
├── assets       # 이미지, 아이콘
├── components   # 공통 UI(common)와 상단바·탭바(layout)
├── hooks        # 커스텀 훅
├── layouts      # 여러 페이지를 감싸는 레이아웃
├── pages        # 기능별 페이지
├── stores       # Zustand 전역 상태
├── styles       # 디자인 토큰, 전역 스타일
├── types        # 공통 타입
└── utils        # 입력 검증, 날짜 등 유틸 함수
```
