// app.js
App({
    onLaunch() {
        const tabarList=[]
        const genPages=[]
tabarList.push("news")
    tabarList.push("fangyuanchushou")
    tabarList.push("fangyuanchuzu")
        this.globalData.tabarList=tabarList
    },
    globalData: {
        name: null,
        goodsList: [],
        detailList: {},
        detailId: null,
        tabarList:[],
        userInfo:{},
        total:"",
        editorContent:''
    },

})