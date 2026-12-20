# UI guidelines

Use a responsive, quiet directory layout with clear profile cards and a distinct
profile form. State prominently that all profiles are fictional.

- Use semantic headings, a main landmark, visible labels, native buttons/selects.
- Name and skills are required; describe comma-separated skills and optional summary.
  Industries are optional, comma-separated, and displayed without changing search or skill filters.
- Associate field errors with inputs; focus the first invalid field.
- Announce successful saves/results with status and failures with alerts.
- Provide visible keyboard focus; never communicate errors by color alone.
- Edit pre-fills the form, focuses its name, and offers cancel; return focus to
  the initiating edit button after save/cancel when that button remains visible.
- On a read failure, show an error and reload guidance, not an editable empty list.
- On a write failure, preserve the draft and previously saved list for retry.
- Do not add destructive recovery controls or claim data is shared or secure.
