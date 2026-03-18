# Bloom: 고민을 성장으로 피워내다

![Bloom Banner](https://img.shields.io/badge/Project-Bloom-EB5757?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-333333?style=for-the-badge)

**Bloom**은 조직의 허리인 중간 관리자들을 위한 **'성장을 위한 리더십 심리 코칭'** 서비스입니다. 위아래로 치이는 압박 속에서 고립감을 느끼는 리더들이 자신의 고민을 객관화하고, AI의 따뜻한 위로와 전문적인 코칭을 통해 진정한 리더로 성장할 수 있도록 돕습니다.

---

## Core Concept

- **Slogan**: "고민을 성장으로 피워내다"
- **Mission**: 리더의 심리적 회복탄력성을 높여 조직 전반에 긍정적인 성장의 순환(Connect, Sustain, Blossom)을 만듭니다.
- **Target**: 직무 스트레스와 고립감을 겪고 있는 기업 내 중간 관리자 및 조직 문화를 개선하고자 하는 HR 담당자.

---

## Key Features

### 1. 그린룸 (Green Room)

리더를 위한 1:1 심리 세이프하우스입니다. 단순한 기록을 넘어 인지행동치료(CBT) 여정을 제공합니다.

- **입장권 생성 (메타인지)**: 상황, 생각, 행동을 분리하여 기록하며 스스로를 객관화합니다.
- **AI 맞춤 팟캐스트**: 12개의 AI 에이전트가 협력하여 사용자의 사연에 딱 맞는 3분짜리 위로 팟캐스트와 만평 이미지를 즉시 생성합니다.
- **인지행동 트래킹**: 고민의 해결 여부를 추적하여 '진짜 문제'와 '지나가는 고민'을 구분할 수 있는 힘을 기릅니다.

### 2. 마인드 온톨로지 (Mind Ontology)

조직의 심리 지형도를 시각화하는 B2B 대시보드입니다.

- **감정의 시각화**: 익명화된 데이터를 바탕으로 조직 내 심리 키워드 네트워크를 구축합니다.
- **구조적 문제 파악**: 개인의 불만을 넘어 조직 시스템의 결함(예: 상하압박, 독박책임 등)을 HR이 데이터 기반으로 파악할 수 있게 합니다.

---

## System Architecture

### 12-Agent AI Pipeline

5단계 TIER 구조를 통해 고품질의 페르소나 맞춤형 코칭 컨텐츠를 생성합니다.

- **Analysis (TIER 0-1)**: 의도 분류, 감정 분석, 주제 구조화 및 고차 추론.
- **Generation & Validation (TIER 2-3)**: 스크립트/이미지 병렬 생성 및 Batch Validator를 통한 자동 품질 검증.
- **Personalization (TIER 4)**: 사용자 스타일에 맞춘 최종 톤앤매너 조정.

### Infrastructure & Dev

- **Cloud-Native**: AWS 환경에서 마이크로서비스 아키텍처(MSA)로 설계.
- **Security**: 제로 트러스트(Zero Trust) 원칙 기반의 민감 데이터 보호 및 Safety CRISIS 선점 메커니즘.
- **Frontend**: FSD(Feature-Sliced Design) 아키텍처 기반의 높은 유지보수성 확보.

---

## Tech Stack

| Category     | Technology                                        |
| :----------- | :------------------------------------------------ |
| **AI**       | LLM, RAG, Python, Prompt Engineering              |
| **Backend**  | Java, Spring Boot, MSA, MySQL, Redis, AWS SES     |
| **Frontend** | Next.js, TypeScript, Zustand, React Query, FSD    |
| **Infra**    | AWS (ALB, Istio, EC2, S3), GitHub Actions, Docker |

---

## Repository Links

프로젝트의 상세 코드는 아래 각 저장소에서 확인하실 수 있습니다.

- **[AI]** [github.com/chilktc/AI](https://github.com/chilktc/AI)
- **[BE]** [github.com/chilktc/be](https://github.com/chilktc/be)
- **[FE]** [github.com/chilktc/fe](https://github.com/chilktc/fe)
- **[Infra]** [github.com/chilktc/infra](https://github.com/chilktc/infra)

---

Copyright © 2026 Bloom Team. All rights reserved.
