<script setup>
import { ref, watch } from 'vue'
import { useNoteStore } from '../stores/note-store';
import { useRouter, useRoute } from 'vue-router'
import router from '../routes/main_router';

const noteStore = useNoteStore()

// console.log(current_note)
const note_title = ref('')
const note_content = ref('')
const route = useRoute()
const showAlert = ref(false)

let id = Number(route.params.id)
let corrent_note = noteStore.notes.find(n => n.id == id)
note_title.value = corrent_note ? corrent_note.title : ''
note_content.value = corrent_note ? corrent_note.content : ''

//使用watch來監聽route.params.id的變化
watch(() => route.params.id, (newID) => {
  id = Number(newID)
  corrent_note = noteStore.notes.find(n => n.id == id) 
  note_title.value = corrent_note ? corrent_note.title : ''
  note_content.value = corrent_note ? corrent_note.content : ''
})
function updateNote(){
  if(corrent_note){
    const res = noteStore.editNote(corrent_note.id, note_title.value, note_content.value)
    if(res){
      showAlert.value = true
      setTimeout(function() {
        showAlert.value = false
        router.push('/')
      },2000)
    }
  }
}

</script>
<template>
<div class="container p-5">
  <div v-show="showAlert" class="alert alert-success text-left" role="alert">
    更新成功!
  </div>
  <h2 class="mb-5">編輯筆記</h2>
  <form @submit.prevent="updateNote">
    <div class="mb-3">
        <input type="text" class="form-control" id="title" placeholder="請輸入標題..." 
        v-model="note_title">
        
    </div>
    <div class="mb-3">
        <textarea class="form-control" id="note" rows="10"
        v-model="note_content"></textarea>
    </div>
    <button class="btn btn-outline-success">更新 <i class="fa-solid fa-floppy-disk"></i></button>
  </form>
</div>

</template>

<style scoped>
  
</style>