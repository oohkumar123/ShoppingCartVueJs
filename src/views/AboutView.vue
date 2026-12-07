<template>
    <div class="about">
        <h2>About this demo</h2>
        <p>Wonderful Widgets is a sample online store built with Vue 3, Vue Router and Vuex. Browse by category, add widgets to your cart and check out.</p>
        <p>Nothing is really for sale and no payment is taken.</p>
    </div>
</template>

<style lang="scss" scoped>
.about {
    text-align: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    color: white;
    font-size: 16px;
    line-height: 160%;
    gap:10px;
    padding: 10px 10px 10px 20px;
    height: 100%;
    h2 {
        font-size: 30px;
        font-weight: 600;
    }
    p {
        max-width: 460px;
    }
    a {
        color:white;
        text-decoration: none;
    }
}
</style>
