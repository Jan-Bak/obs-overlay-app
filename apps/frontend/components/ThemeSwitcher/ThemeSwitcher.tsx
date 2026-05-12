'use client';

import { toggleTheme } from 'apps/frontend/store/features/theme/themeSlice';
import { useAppDispatch, useAppSelector } from 'apps/frontend/store/hooks';

export function ThemeSwitcher() {
  const dispatch = useAppDispatch();
  const theme = useAppSelector((state) => state.theme.mode);

  return (
    <button
      onClick={() => dispatch(toggleTheme())}
      style={{
        padding: '10px 20px',
        backgroundColor: theme === 'light' ? '#f0f0f0' : '#333',
        color: theme === 'light' ? '#000' : '#fff',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
      }}
    >
      Theme: {theme} 🌓
    </button>
  );
}

export default ThemeSwitcher;
