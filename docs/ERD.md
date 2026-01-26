# ERD (Entity Relationship Diagram)

Below is the ERD for the current Prisma schema. You can paste the Mermaid block into any Mermaid-compatible viewer.

```mermaid
erDiagram
  Person {
    text id PK
    text firstName
    text lastName
    text fullName
    timestamp birthDate
    text gender
    ProfileStatus status
    boolean isLightProfile
    boolean notificationsEnabled
    timestamp createdAt
    timestamp updatedAt
  }

  BaptismSlot {
    text id PK
    timestamp slotStart
    int capacity
    text priestName
    timestamp createdAt
  }

  BaptismReservation {
    text id PK
    text slotId FK
    text childName
    BaptismReservationStatus status
    boolean attendedPreJordan
    timestamp createdAt
  }

  BaptismRecord {
    text id PK
    text reservationId FK
    text childId FK
    int bookNumber
    int pageNumber
    int lineNumber
    text certificatePath
    timestamp sealedAt
  }

  BaptismParent {
    text id PK
    text baptismId FK
    text personId FK
    ParentRole role
  }

  BaptismGodparent {
    text id PK
    text baptismId FK
    text personId FK
  }

  MarriageApplication {
    text id PK
    text groomId FK
    text brideId FK
    boolean groomBaptizedHere
    boolean brideBaptizedHere
    text groomExternalCertRef
    text brideExternalCertRef
    text groomExternalParish
    text brideExternalParish
    text groomParishEmail
    text brideParishEmail
    timestamp bannsPostedAt
    timestamp bannsEligibleAt
    text bannsPdfPath
    text dispensationRef
    text status
    timestamp createdAt
    timestamp updatedAt
  }

  MarriageRecord {
    text id PK
    text applicationId FK
    text witnessOne
    text witnessTwo
    text officiantName
    timestamp sealedAt
    boolean noticeRequired
  }

  AdnotationNotice {
    text id PK
    text marriageId FK
    text parishName
    text parishEmail
    text noticePath
    NoticeStatus status
    timestamp createdAt
  }

  FamilyLink {
    text id PK
    text fromPersonId FK
    text toPersonId FK
    RelationType relationType
  }

  MassIntention {
    text id PK
    text name
    IntentionType type
    timestamp scheduledAt
    float stipendAmount
    timestamp createdAt
  }

  FuneralRecord {
    text id PK
    text personId FK
    text deathCertificateRef
    boolean anointingReceived
    timestamp burialDate
    timestamp createdAt
  }

  RemembranceEntry {
    text id PK
    text personId FK
    text eventType
    timestamp eventDate
  }

  BaptismSlot ||--o{ BaptismReservation : has
  BaptismReservation ||--o| BaptismRecord : seals
  Person ||--o{ BaptismRecord : child
  BaptismRecord ||--o{ BaptismParent : has
  Person ||--o{ BaptismParent : parent
  BaptismRecord ||--o{ BaptismGodparent : has
  Person ||--o{ BaptismGodparent : godparent

  Person ||--o{ MarriageApplication : groom
  Person ||--o{ MarriageApplication : bride
  MarriageApplication ||--o| MarriageRecord : results
  MarriageRecord ||--o{ AdnotationNotice : notices

  Person ||--o{ FamilyLink : from
  Person ||--o{ FamilyLink : to

  Person ||--o{ FuneralRecord : has
  Person ||--o{ RemembranceEntry : has
```
