import { defineStore } from "pinia"

export const useNoteStore = defineStore('note', {
  state: ( )=> ({
    //定義所有有變數質與資料
    notes:[{
        "id": 1,
        "title": "近期閱讀計畫",
        "content": "讀完《Fourth Wing》、《非虛構寫作指南》，寫心得筆記",
        "isPinned": false
      },
      {
        "id": 2,
        "title": "《原子習慣》",
        "content": "每天進步1%，一年後將會有巨大的改變。重點在於建立系統，而非單純設定目標。",
        "isPinned": false
      },
      {
        "id": 3,
        "title": "2024 必讀書單",
        "content": "1. 晶片戰爭 2. 金錢心理學 3. 人類大歷史 4. 逆思維",
        "isPinned": false
      },
      {
        "id": 4,
        "title": "威廉．透納特展",
        "content": "｢威廉．透納特展：崇高的迴響」，地點：中正紀念堂。",
        "isPinned": true
      },
      {
        "id": 5,
        "title": "《剛剛離開的世界》 ",
        "content": "韓國科幻小說家金草葉，科幻短篇集",
        "isPinned": true
      },
      {
        "id": 6,
        "title": "《小蘑菇》",
        "content": "作者：一十四洲。風格：末日廢土。不要溫柔地走入那良夜",
        "isPinned": false
      },
      {
        "id": 7,
        "title": "待購書單",
        "content": "《槍炮、病菌與鋼鐵》、《流浪者之歌》、《日花閃爍》、《苦難罐頭》",
        "isPinned": true
      },
      {
        "id": 8,
        "title": "《被討厭的勇氣》 ",
        "content": "一切的煩惱都來自於人際關係。課題分離：分清楚這是誰的課題，不要干涉別人的課題。",
        "isPinned": false
      },
      {
        "id": 9,
        "title": "心流 Flow ",
        "content": "當挑戰與技能匹配時，人會進入心流狀態，感受到極致的專注與愉悅。",
        "isPinned": false
      },
      {
        "id": 10,
        "title": "思考，快與慢",
        "content": "系統一：直覺、快速、無意識；系統二：邏輯、緩慢、費力。人類往往過度依賴系統一。",
        "isPinned": false
      }
      
    ]
  }),
  getters: {
    //預設取得資料庫函式集
    showPinned(){
      return this.notes.filter(note => note.isPinned)
    },
    showUnpinned(){
      return this.notes.filter(note => !note.isPinned)
    },
  },
  actions: {
    //設定要做的函數功能
    addNote(item){
      console.log(item)
      // if( !item.title ) return
      const last_id = this.notes.length +1
      this.notes.push({
        id: last_id,
        title: item.title1,
        content: item.content1,
        isPinned: false
      })
      return true
    },
    editNote(id, new_title, new_content){
      const note = this.notes.find(note => note.id === id)
      if(!note) return false
      note.title = new_title
      note.content = new_content
      return true
    },
    searchNotes(keyword){
      this.searchResults = this.notes.filter(note => note.title.includes(keyword) || note.content.includes(keyword))
      console.log(this.searchResults)
    },
    deleteNote(id){
      this.notes = this.notes.filter(note => note.id !== id)
    },
    markedPinned(id){
      const note = this.notes.find(note => note.id === id)
      note.isPinned = !note.isPinned
    },

  }

})