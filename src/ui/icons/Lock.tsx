export default function LockIcon({
  color = 'currentColor',
}: {
  color?: string
}) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4.66732 6.66666V5.33332C4.66732 3.49237 6.15971 1.99999 8.00065 1.99999C9.8416 1.99999 11.334 3.49237 11.334 5.33332V6.66666M8.00065 9.66666V11M5.33398 14H10.6673C11.7719 14 12.6673 13.1046 12.6673 12V8.66666C12.6673 7.56209 11.7719 6.66666 10.6673 6.66666H5.33398C4.22941 6.66666 3.33398 7.56209 3.33398 8.66666V12C3.33398 13.1046 4.22941 14 5.33398 14Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
