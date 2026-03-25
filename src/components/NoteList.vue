<script setup>
import { useNoteStore } from "../stores/note-store"
import { storeToRefs } from "pinia";
const noteStore = useNoteStore();

//const{別名}= 
const {showPinned, showUnpinned} = storeToRefs(noteStore)

function confirmDelete(id){
  if (confirm('確定要刪除這則筆記嗎?')) {
    noteStore.deleteNote(id)
  }
}

</script>

<template>
  <div class="sidebar">
    <div class="container">
    <router-link to="/add_note">
      <button class="mt-3 btn btn-outline-success"><i class="fa-solid fa-square-plus"></i>新增筆記</button>
    </router-link>
      
      <h5 class="mt-4">筆記列表</h5>
      <h6 class="mt-4">重要</h6>
      <ul class="list-group">
        <li class="list-group-item d-flex justify-content-between align-items-center" v-for="(item, i) in showPinned">
          <i class="fa-solid fa-thumbtack me-3 mb-3 rotate" @click="noteStore.markedPinned(item.id)"></i>
          <span>{{item.title}}</span>
          <div class="icon-group">
            <router-link :to="{name: 'edit_note', params: {id: item.id}}" ><i class="fa-solid fa-pen-to-square me-3"></i></router-link>

            <i class="fa-solid fa-trash" @click="confirmDelete(item.id)"></i>

            
          </div>
        </li>
      </ul>
      <h6 class="mt-4">一般</h6>
      <ul class="list-group">
        <li class="list-group-item d-flex justify-content-between align-items-center" v-for="(item, i) in showUnpinned">
          <i class="fa-solid fa-thumbtack me-3 mb-3" @click="noteStore.markedPinned(item.id)"></i>
          <span>{{item.title}}</span>
          <div class="icon-group">
            <router-link :to="{name: 'edit_note', params: {id: item.id}}"><i class="fa-solid fa-pen-to-square me-3"></i></router-link>

            <i class="fa-solid fa-trash"  @click="confirmDelete(item.id)"></i>

            
          </div>
        </li>
      </ul>
    </div>
  </div>
  
</template>

<style scoped>
.icon-group{
  display: flex;
  width: 50px;
  justify-content: space-between;
  align-items: center;
}
.icon-group i{
  color: rgb(29, 152, 29);
  cursor: pointer;
}
.icon-group i:hover{
  color:chocolate;
}

.rotate {
  transform: rotate(45deg);
  color: red;
}

</style>