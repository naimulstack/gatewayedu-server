# GateWayEdu

## 1. Overview

GateWayEdu is a role-based education platform built with Next.js App Router, TypeScript, Tailwind CSS v4, Express, MongoDB, and Better Auth/JWT.

## 2. Roles & Features

| Role | Features |
| --- | --- |
| Visitor | Catalog, search, role-switcher pills, sample preview, inquiry drawer |
| Student | Course workspace, progress/streaks, assignments, quizzes, grades, certificates, "Resume" hero card |
| Instructor | Course/module builder, attendance, grading queue, rubrics, announcements, bulk actions |
| Parent | Read-only progress digest, attendance alerts, fee/invoice status, instructor messaging |
| Admin | RBAC manager, course approvals, analytics, audit logs, broadcasts, view-as-student preview |

## 3. Security

- Route and API RBAC guards enforce permissions for every protected page and endpoint.
- JWT/Better Auth session validation on all authenticated requests.
- Scoped cohort and student data access prevents cross-role and cross-tenant reads or writes.
- Admin view-as-student preview is read-only and audited.

## 4. UX & Modern Touches

- Intent-first landing page with clear next actions per visitor goal.
- Read-only role sandbox tour for exploring each portal without mutating data.
- Mobile-first layouts with drawer navigation and a bottom nav below 768px.
- Accessible by default: semantics, focus states, keyboard support, contrast, reduced motion.
- Global search with Cmd/Ctrl+K.

## 5. Build Phases

- **P1:** Auth/RBAC, shared layout, public catalog, design tokens.
- **P2:** Student player, Instructor CRUD/grading, Admin approvals/metrics.
- **P3:** Parent digest, notifications, global search, role sandbox.

## 6. Color System

### Brand

| Token | Light | Dark |
| --- | --- | --- |
| primary | `#4F46E5` | `#6366F1` |
| hover | `#4338CA` | `#818CF8` |
| soft | `#EEF2FF` | `rgba(99,102,241,0.16)` |
| secondary | `#0D9488` | `#14B8A6` |
| accent | `#D97706` | `#F59E0B` |

### Surfaces

| Token | Light | Dark |
| --- | --- | --- |
| canvas | `#F8FAFC` | `#0B1120` |
| surface | `#FFFFFF` | `#111827` |
| muted | `#F1F5F9` | `#1E293B` |
| border | `#E2E8F0` | `#334155` |
| border-strong | `#CBD5E1` | `#475569` |

### Text

| Token | Light | Dark |
| --- | --- | --- |
| primary | `#0F172A` | `#F8FAFC` |
| secondary | `#334155` | `#CBD5E1` |
| muted | `#64748B` | `#94A3B8` |
| on-primary | `#FFFFFF` | `#FFFFFF` |

### Role Badges

| Role | Text | Background |
| --- | --- | --- |
| Admin | `#7C3AED` | `#F5F3FF` |
| Instructor | `#0369A1` | `#E0F2FE` |
| Student | `#047857` | `#D1FAE5` |
| Parent | `#B45309` | `#FEF3C7` |

### Status

| Token | Text | Background |
| --- | --- | --- |
| success | `#16A34A` | `#DCFCE7` |
| warning | `#D97706` | `#FEF3C7` |
| error | `#DC2626` | `#FEE2E2` |
| info | `#2563EB` | `#DBEAFE` |

## 7. CSS Tokens

```css
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));

@theme inline {
  --color-brand: var(--brand);
  --color-brand-hover: var(--brand-hover);
  --color-brand-soft: var(--brand-soft);
  --color-brand-secondary: var(--brand-secondary);
  --color-brand-accent: var(--brand-accent);

  --color-canvas: var(--canvas);
  --color-surface: var(--surface);
  --color-muted: var(--muted);
  --color-border: var(--border);
  --color-border-strong: var(--border-strong);

  --color-text: var(--text);
  --color-text-secondary: var(--text-secondary);
  --color-text-muted: var(--text-muted);
  --color-on-primary: var(--on-primary);

  --color-badge-admin: var(--badge-admin);
  --color-badge-admin-soft: var(--badge-admin-soft);
  --color-badge-instructor: var(--badge-instructor);
  --color-badge-instructor-soft: var(--badge-instructor-soft);
  --color-badge-student: var(--badge-student);
  --color-badge-student-soft: var(--badge-student-soft);
  --color-badge-parent: var(--badge-parent);
  --color-badge-parent-soft: var(--badge-parent-soft);

  --color-success: var(--success);
  --color-success-soft: var(--success-soft);
  --color-warning: var(--warning);
  --color-warning-soft: var(--warning-soft);
  --color-error: var(--error);
  --color-error-soft: var(--error-soft);
  --color-info: var(--info);
  --color-info-soft: var(--info-soft);
}

:root {
  --brand: #4F46E5;
  --brand-hover: #4338CA;
  --brand-soft: #EEF2FF;
  --brand-secondary: #0D9488;
  --brand-accent: #D97706;

  --canvas: #F8FAFC;
  --surface: #FFFFFF;
  --muted: #F1F5F9;
  --border: #E2E8F0;
  --border-strong: #CBD5E1;

  --text: #0F172A;
  --text-secondary: #334155;
  --text-muted: #64748B;
  --on-primary: #FFFFFF;

  --badge-admin: #7C3AED;
  --badge-admin-soft: #F5F3FF;
  --badge-instructor: #0369A1;
  --badge-instructor-soft: #E0F2FE;
  --badge-student: #047857;
  --badge-student-soft: #D1FAE5;
  --badge-parent: #B45309;
  --badge-parent-soft: #FEF3C7;

  --success: #16A34A;
  --success-soft: #DCFCE7;
  --warning: #D97706;
  --warning-soft: #FEF3C7;
  --error: #DC2626;
  --error-soft: #FEE2E2;
  --info: #2563EB;
  --info-soft: #DBEAFE;
}

.dark {
  --brand: #6366F1;
  --brand-hover: #818CF8;
  --brand-soft: rgba(99, 102, 241, 0.16);
  --brand-secondary: #14B8A6;
  --brand-accent: #F59E0B;

  --canvas: #0B1120;
  --surface: #111827;
  --muted: #1E293B;
  --border: #334155;
  --border-strong: #475569;

  --text: #F8FAFC;
  --text-secondary: #CBD5E1;
  --text-muted: #94A3B8;
  --on-primary: #FFFFFF;
}
```

## 8. Route Structure

```text
src/app/
├─ (public)/
│  ├─ page.tsx
│  ├─ catalog/
│  │  ├─ page.tsx
│  │  └─ [courseId]/page.tsx
│  ├─ preview/[courseId]/page.tsx
│  └─ inquiry/
├─ (auth)/
│  ├─ login/page.tsx
│  ├─ register/page.tsx
│  └─ forgot-password/page.tsx
└─ (portal)/
   ├─ layout.tsx
   └─ [role]/
      ├─ layout.tsx
      ├─ page.tsx
      ├─ courses/[courseId]/page.tsx
      ├─ assignments/[assignmentId]/page.tsx
      ├─ quizzes/[quizId]/page.tsx
      ├─ grades/page.tsx
      ├─ certificates/page.tsx
      ├─ attendance/page.tsx
      ├─ announcements/page.tsx
      ├─ messages/page.tsx
      ├─ analytics/page.tsx
      ├─ users/page.tsx
      ├─ approvals/page.tsx
      ├─ audit-logs/page.tsx
      └─ settings/page.tsx
```
