<template>
  <div class="app">
    <header class="header">
      <div class="header-content">
        <h1>TODO List</h1>
      </div>
    </header>
    <main class="main">
      <NuxtPage />
    </main>
  </div>
</template>

<style>
body {
  margin: 0;
  background: #f0fbff;
  color: #083344;
  font-family: -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Arial, sans-serif;
}

.app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.header {
  background: #bfdbfe;
  color: #083344;
  width: 100%;
  position: sticky;
  top: 0;
  z-index: 10;
  box-shadow: 0 1px 6px rgba(14, 165, 233, 0.06);
  border-bottom: 1px solid #e6f6ff;
  border-radius: 0 0 10px 10px;
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.header h1 {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 600;
}

.main {
  flex: 1;
  padding: 1rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
  box-sizing: border-box;
}

@media (min-width: 768px) {
  .main {
    padding: 2rem;
  }
}
</style>
