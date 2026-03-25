<script setup>
import { ref } from 'vue'
import { useNoteStore } from '../stores/note-store';
import { useRouter } from 'vue-router';
const noteStore = useNoteStore()
const router = useRouter()
const keyword = ref("")
async function searchNotes() {
  const results = await noteStore.searchNotes(keyword.value);
  if(results.length > 0){
    router.push({name: 'search'});
  }
}

</script>
<template>
  <section id="Primary">
    <nav class="navbar navbar-expand-lg bg-success p-2 bg-opacity-10 shadow-sm">
      <div class="container-fluid justify-content-between">
        <!-- <a class="navbar-brand d-flex align-items-center" href="#">
          <img src="../../public/note_logo.png" class="logo" alt="">
          <span>我的筆記應用</span>
        </a> -->

        <router-link class="navbar-brand fw-bolder" to="/"><img class="logo" src="../../public/logo.png" alt="">MY NOTE</router-link>

        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse justify-content-end" id="navbarSupportedContent">
          <form class="d-flex ms-auto" @submit.prevent="searchNotes"> 
            <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search" v-model="keyword">
            <button class="btn btn-outline-success" type="submit"><i class="fa-solid fa-magnifying-glass"></i></button>
          </form>
        </div>
      </div>
    </nav>
  </section>
</template>

<style scoped>
  .logo{
    width: 50px;
  }


</style>