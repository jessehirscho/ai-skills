---
name: react-composition-patterns
description: Use when refactoring or designing React components whose API is getting unwieldy — many boolean props (isEditing, isThread, compact, withIcon), nested ternaries for variants, prop-drilled state, renderX props, or shadcn-style UI primitives that need to be extended. Covers compound components, explicit variant components, lifting state into providers, children over render props, and React 19 changes (ref as prop, use(), no forwardRef). Not for render performance (vercel:react-best-practices), visual design (frontend-design), or non-React code.
---

# React Composition Patterns

Prefer composing small parts over adding flags to one big component. Every boolean prop doubles the number of states a component can be in; composition keeps each use site explicit.

## 1. Replace boolean props with composition (highest impact)

Smell: `<Card isCompact hasImage isFeatured showFooter />`, or a component body with chains like `isEditing ? <A/> : isForwarding ? <B/> : <C/>`.

```tsx
// Before: one component, N flags, 2^N states
<Composer isThread isEditing channelId={id} onSubmit={save} />

// After: shared parts, each variant explicit
function EditComposer() {
  return (
    <Composer.Frame>
      <Composer.Input />
      <Composer.Footer>
        <Composer.CancelEdit />
        <Composer.SaveEdit />
      </Composer.Footer>
    </Composer.Frame>
  )
}
```

Rule of thumb: if a boolean changes *which children render*, it should be composition. If it changes *how one element looks* (size, tone), use a `cva` variant prop instead.

## 2. Compound components with shared context

Parent owns state; subcomponents read it from context and are attached as static members.

```tsx
const TabsContext = createContext<{ value: string; setValue(v: string): void } | null>(null)

function useTabs() {
  const ctx = use(TabsContext) // React 19; useContext(TabsContext) on 18
  if (!ctx) throw new Error('Tabs parts must be rendered inside <Tabs>')
  return ctx
}

function Tabs({ defaultValue, children }: { defaultValue: string; children: React.ReactNode }) {
  const [value, setValue] = useState(defaultValue)
  return <TabsContext value={{ value, setValue }}>{children}</TabsContext>
}
Tabs.Trigger = function Trigger({ value, children }: { value: string; children: React.ReactNode }) {
  const t = useTabs()
  return <button aria-selected={t.value === value} onClick={() => t.setValue(value)}>{children}</button>
}
```

This is how the Radix/shadcn primitives in a Tailwind v4 + shadcn project work; match that shape when adding new UI primitives.

## 3. Explicit variant components

Instead of `<Button loading danger icon />` with internal branching, export `PrimaryButton`, `DangerButton`, `LoadingButton` that each compose a shared base. Callers read what they get.

## 4. Lift state into a provider; keep UI decoupled from state source

- Put state in a provider so siblings outside the visual tree (a toolbar button beside a form) can reach it.
- Give the context a generic shape — `{ state, actions, meta }` — so the same UI works against local `useState`, a global store, or server-synced state. Only the provider knows which.
- UI parts import the hook for the *interface*, never the concrete store.

```tsx
interface FormCtx { state: { draft: string }; actions: { update(v: string): void; submit(): void }; meta: { inputRef: React.RefObject<HTMLInputElement | null> } }
```

## 5. Children over render props

`<Panel header={<Title/>}>` or `<Panel><Panel.Header/>…</Panel>` beats `renderHeader={() => …}`. Keep render props only when the child needs data from the parent at render time (virtualized rows, per-item context).

## 6. React 19 notes (skip on 18)

| 18 | 19 |
|----|----|
| `forwardRef((props, ref) => …)` | `function X({ ref, ...props })` — ref is a normal prop |
| `useContext(Ctx)` | `use(Ctx)` (also works after early returns) |
| `<Ctx.Provider value>` | `<Ctx value>` |

Check the installed version first: `node -p "require('react/package.json').version"`. These React 19 patterns need React 19.x; on React 18.x keep `forwardRef` and `useContext`.

## Refactor procedure

1. List the boolean props and which children/branches each one toggles.
2. Group flags that always travel together → they are really a variant.
3. Extract the shared pieces as subcomponents; keep one thin wrapper per variant.
4. Move shared state into a provider only when siblings need it (do not add context for a single parent→child hop).
5. Update call sites one at a time; run tests (`vitest`/`jest`) after each. Do not change visual output in the same PR.

## Quick reference

| Smell | Fix |
|-------|-----|
| 3+ booleans on one component | Compound parts / explicit variants |
| Ternary chain in JSX | One component per branch |
| Prop drilled through 3+ levels | Provider with `{state, actions, meta}` |
| `renderFoo` props | `children` or slot subcomponents |
| `forwardRef` in React 19 code | `ref` prop |
| Size/tone flag | Keep as `cva` variant, not composition |
