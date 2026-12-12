// Small red heart drawn as an image, so it looks the same on every phone (no emoji).
export default function Heart() {
  return (
    <svg className="heart" viewBox="0 0 24 22" width="1em" height="1em" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 21.6 10.3 20C4.2 14.5 0.5 11.1 0.5 6.9 0.5 3.5 3.1 0.9 6.5 0.9c1.9 0 3.7 0.9 5.5 2.6C13.8 1.8 15.6 0.9 17.5 0.9c3.4 0 6 2.6 6 6 0 4.2-3.7 7.6-9.8 13.1L12 21.6z"
      />
    </svg>
  );
}
