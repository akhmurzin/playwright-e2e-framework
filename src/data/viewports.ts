export interface Viewport {
  name: string;
  width: number;
  height: number;
}

// Common desktop sizes. 1024 px is the narrowest width that still shows the full navigation bar;
// below it the site switches to the mobile menu.
export const desktopViewports: Viewport[] = [
  { name: 'Full HD', width: 1920, height: 1080 },
  { name: 'laptop', width: 1366, height: 768 },
  { name: 'HD', width: 1280, height: 720 },
  { name: 'smallest desktop', width: 1024, height: 768 },
];
