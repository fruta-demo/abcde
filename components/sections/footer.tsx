export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        {/* AI: tailor footer copy to brand voice */}
        <p>© {new Date().getFullYear()} Brand. All rights reserved.</p>
        <p>Made for demo purposes.</p>
      </div>
    </footer>
  );
}
