<template>
  <header>
    <div class="wrapper">{{ $translate('greetings.hello') }}
    </div>
    <img alt="Vue logo" class="logo" src="./assets/logo.svg" width="125" height="125" />
    <nav>
      <CustomRouterLink to="/">main</CustomRouterLink>
      <CustomRouterLink to="/about">about</CustomRouterLink>
      <CustomRouterLink to="/about2">страницы нет</CustomRouterLink>
    </nav>
  </header>

  <main>
    <CustomRouterView />
  </main>
</template>

<style scoped>
header {
  line-height: 1.5;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }
}

nav {
  display: flex;
  flex-direction: column;
}
</style>
