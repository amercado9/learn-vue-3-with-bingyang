<template>
    <div class="blog-posts-layout">
        <aside class="blog-post-list">
            <BlogPostsList></BlogPostsList>
        </aside>
        <main class="blog-post-content-with-sidebar">
            <!-- This is the defualt router view-->
            <router-view class="blog-post-content" v-slot="{Component, route}">
                 <transition mode="out-in"
                    enter-active-class="animate__animated animate__rotateInDownLeft animate__faster"
                    leave-active-class="animate__animated animate__rotateOutUpRight animate__faster">
                    <component :is="Component" :key="route.path"></component>
                </transition>
            </router-view>
                <!-- This is the named router view-->
            <router-view name="sidebar"></router-view>
        </main>
    </div>
</template>

<script setup>
import BlogPostsList from '@/components/BlogPostsList.vue';
import router from '@/router';

</script>

<style lang="scss" scoped>
.blog-posts-layout {
    display: flex;
    width: 100%;
    gap: 1rem;

    .blog-post-list{
        flex: 0 0 25%
    }

    .blog-post-content-with-sidebar {
        display: flex;
        flex: 0 0 75%;

        .blog-post-content {
            flex: 1; //take up the remaining space
        }
    }
}


</style>