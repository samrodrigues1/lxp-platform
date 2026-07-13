# LXP — Entity Relationship Diagram

```mermaid
erDiagram
    USER ||--o{ COURSE : "instructs"
    USER ||--o{ ENROLLMENT : "enrolls"
    USER ||--o{ QUIZ_SUBMISSION : "submits"
    USER ||--o{ CERTIFICATE : "earns"

    CATEGORY ||--o{ COURSE : "categorizes"

    COURSE ||--o{ COURSE_MODULE : "contains"
    COURSE ||--o{ ENROLLMENT : "has"
    COURSE ||--o{ CERTIFICATE : "issued_for"

    COURSE_MODULE ||--o{ LESSON : "contains"
    COURSE_MODULE ||--o{ QUIZ : "has"

    LESSON ||--o{ LESSON_PROGRESS : "tracked_by"

    ENROLLMENT ||--o{ LESSON_PROGRESS : "tracks"

    QUIZ ||--o{ QUESTION : "contains"
    QUIZ ||--o{ QUIZ_SUBMISSION : "receives"

    QUESTION ||--o{ QUESTION_OPTION : "has"

    USER {
        uuid id PK
        string email UK
        string password
        string firstName
        string lastName
        enum role
        string avatarUrl
        datetime createdAt
        datetime updatedAt
    }

    CATEGORY {
        uuid id PK
        string name UK
        string slug UK
    }

    COURSE {
        uuid id PK
        string title
        string slug UK
        string description
        string thumbnailUrl
        uuid instructorId FK
        uuid categoryId FK
        enum level
        decimal price
        boolean isPublished
        datetime createdAt
        datetime updatedAt
    }

    COURSE_MODULE {
        uuid id PK
        uuid courseId FK
        string title
        int order
    }

    LESSON {
        uuid id PK
        uuid moduleId FK
        string title
        string content
        string videoUrl
        int order
        int durationSeconds
    }

    ENROLLMENT {
        uuid id PK
        uuid userId FK
        uuid courseId FK
        decimal progressPercent
        datetime enrolledAt
        datetime completedAt
    }

    LESSON_PROGRESS {
        uuid id PK
        uuid enrollmentId FK
        uuid lessonId FK
        boolean isCompleted
        datetime completedAt
    }

    QUIZ {
        uuid id PK
        uuid moduleId FK
        string title
        int passingScore
    }

    QUESTION {
        uuid id PK
        uuid quizId FK
        string text
        enum type
    }

    QUESTION_OPTION {
        uuid id PK
        uuid questionId FK
        string text
        boolean isCorrect
    }

    QUIZ_SUBMISSION {
        uuid id PK
        uuid quizId FK
        uuid userId FK
        int score
        datetime submittedAt
    }

    CERTIFICATE {
        uuid id PK
        uuid userId FK
        uuid courseId FK
        string certificateUrl
        datetime issuedAt
    }
```

## Notes
- `USER.role` — enum: `STUDENT | INSTRUCTOR | ADMIN`
- `COURSE.level` — enum: `BEGINNER | INTERMEDIATE | ADVANCED`
- `QUESTION.type` — enum: `SINGLE_CHOICE | MULTIPLE_CHOICE`
- `ENROLLMENT` is the join entity between `USER` and `COURSE`; `LESSON_PROGRESS` tracks per-lesson completion within an enrollment
- Soft deletes are omitted at this stage — can be added via `deletedAt` in a later module if required
