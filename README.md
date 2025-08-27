# NestJS Kafka 하이브리드 애플리케이션

이 프로젝트는 NestJS를 기반으로 한 하이브리드 애플리케이션으로, **이벤트 기반 아키텍처(Event-Driven Architecture)**를 구현합니다. 가상의 결제 이벤트를 **Apache Kafka**를 통해 발행하고 소비하며, 단일 애플리케이션 내에서 HTTP 서버와 Kafka 마이크로서비스를 동시에 운영하는 방식을 보여줍니다.

-   **Payments Service**: HTTP 엔드포인트를 통해 가상 결제 요청을 받습니다.
-   **Dashboard Service**: Kafka의 `payment_processed` 토픽을 구독하여 결제 이벤트를 실시간으로 처리합니다.

## 기술 스택

-   **NestJS**: Node.js 기반의 서버 프레임워크
-   **Apache Kafka**: 분산 이벤트 스트리밍 플랫폼
-   **TypeScript**: 정적 타입 언어
-   **Docker (선택 사항)**: Kafka 실행을 위한 컨테이너 환경

## 설치 및 실행

### 필수 설치 항목
-   [Node.js](https://nodejs.org/) (버전 18 이상)
-   [Docker](https://www.docker.com/) (로컬에서 Kafka를 실행하기 위함)

### 1단계: Kafka 실행
Docker Compose를 사용하여 로컬 환경에 Kafka와 ZooKeeper를 빠르게 실행할 수 있습니다.

**`docker-compose.yml` 파일 생성**

```yaml
version: '3'
services:
  zookeeper:
    image: confluentinc/cp-zookeeper:7.0.1
    container_name: zookeeper
    environment:
      ZOOKEEPER_CLIENT_PORT: 2181
      ZOOKEEPER_TICK_TIME: 2000
    ports:
      - "2181:2181"

  kafka:
    image: confluentinc/cp-kafka:7.0.1
    container_name: kafka
    depends_on:
      - zookeeper
    ports:
      - "9092:9092"
    environment:
      KAFKA_BROKER_ID: 1
      KAFKA_ZOOKEEPER_CONNECT: zookeeper:2181
      KAFKA_ADVERTISED_LISTENERS: PLAINTEXT://localhost:9092
      KAFKA_OFFSETS_TOPIC_REPLICATION_FACTOR: 1