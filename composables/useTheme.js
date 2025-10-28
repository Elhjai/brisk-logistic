export const useTheme = () => {
  const theme = useState('theme', () => 'light')
  
  const toggleTheme = () => {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
    if (process.client) {
      document.documentElement.classList.toggle('dark')
      localStorage.setItem('theme', theme.value)
    }
  }
  
  const initTheme = () => {
    if (process.client) {
      const savedTheme = localStorage.getItem('theme') || 'light'
      theme.value = savedTheme
      if (savedTheme === 'dark') {
        document.documentElement.classList.add('dark')
      }
    }
  }
  
  return {
    theme: readonly(theme),
    toggleTheme,
    initTheme
  }
}