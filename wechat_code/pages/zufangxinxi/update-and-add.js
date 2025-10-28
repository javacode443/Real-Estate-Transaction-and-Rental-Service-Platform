// pages/edit/edit.js
const {
detail,
option,
update,
add,
list,
    follow,
    faceMatch,
    session
} = require("../../api/index.js")


const utils = require("../../utils/index.js")

Page({

/**
* 页面的初始数据
*/
data: {
    baseURL:'',
    sessionReadArr:[],

detailList: null,
id: "",
cross:"",
ruleForm:{},
userid:getApp().globalData.userInfo.id,
userInfo:getApp().globalData.userInfo,
ro:{
},

    fangwumingcheng:"",
    fangwuleixing:"",
    fangwumianji:"",
    fangwudizhi:"",
    chuzujiage:"",
    jingjirenzhanghao:"",
    jingjirenxingming:"",
    yonghuming:"",
    yonghuxingming:"",
    chuzushijian:"请选择时间",
showchuzushijian:false,
    zulinyueshu:"",
},

/**
* 生命周期函数--监听页面加载
*/
async onLoad(options) {
    if(!this.data.userid){
        let nowTable = wx.getStorageSync("nowTable");
        const res = await session(nowTable)
        getApp().globalData.userInfo=res.data
    }
    let baseURL =wx.getStorageSync('baseURL') + '/'
const id = getApp().globalData.detailId
    this.setData({
        refid:id,
        baseURL
    })
//人脸识别


let  ro=this.data.ro
if(options?.cross){
var obj = wx.getStorageSync('crossObj');
for (var o in obj){
if(o=='fangwumingcheng'){
this.setData({
  'ruleForm.fangwumingcheng' : obj[o],
})
ro.fangwumingcheng = true;
continue;
}
if(o=='fangwuleixing'){
this.setData({
  'ruleForm.fangwuleixing' : obj[o],
})
ro.fangwuleixing = true;
continue;
}
if(o=='fangwumianji'){
this.setData({
  'ruleForm.fangwumianji' : obj[o],
})
ro.fangwumianji = true;
continue;
}
if(o=='fangwudizhi'){
this.setData({
  'ruleForm.fangwudizhi' : obj[o],
})
ro.fangwudizhi = true;
continue;
}
if(o=='chuzujiage'){
this.setData({
  'ruleForm.chuzujiage' : obj[o],
})
ro.chuzujiage = true;
continue;
}
if(o=='jingjirenzhanghao'){
this.setData({
  'ruleForm.jingjirenzhanghao' : obj[o],
})
ro.jingjirenzhanghao = true;
continue;
}
if(o=='jingjirenxingming'){
this.setData({
  'ruleForm.jingjirenxingming' : obj[o],
})
ro.jingjirenxingming = true;
continue;
}
if(o=='yonghuming'){
this.setData({
  'ruleForm.yonghuming' : obj[o],
})
ro.yonghuming = true;
continue;
}
if(o=='yonghuxingming'){
this.setData({
  'ruleForm.yonghuxingming' : obj[o],
})
ro.yonghuxingming = true;
continue;
}
if(o=='chuzushijian'){
this.setData({
  'ruleForm.chuzushijian' : obj[o],
})
ro.chuzushijian = true;
continue;
}
if(o=='zulinyueshu'){
this.setData({
  'ruleForm.zulinyueshu' : obj[o],
})
ro.zulinyueshu = true;
continue;
}
if(o=='zongjia'){
this.setData({
  'ruleForm.zongjia' : obj[o],
})
ro.zongjia = true;
continue;
}
}
  let  statusColumnName=wx.getStorageSync('statusColumnName');
    statusColumnName=statusColumnName.replace('[',"").replace(']',"");
    this.setData({
        ro,
        cross:options?.cross,
        statusColumnName
    })
}

if(id){
// 如果上一级页面传递了id，获取改id数据信息
const   data=getApp().globalData.detailList


const url = wx.getStorageSync("baseURL") + "/"
const detailList = data
this.setData({
detailList,
     fangwumingcheng: data.fangwumingcheng,
     fangwuleixing: data.fangwuleixing,
     fangwumianji: data.fangwumianji,
     fangwudizhi: data.fangwudizhi,
     chuzujiage: data.chuzujiage,
     jingjirenzhanghao: data.jingjirenzhanghao,
     jingjirenxingming: data.jingjirenxingming,
     yonghuming: data.yonghuming,
     yonghuxingming: data.yonghuxingming,
        chuzushijian:utils.getCurrentDate("yMDhms"),
        ispay: '未支付',

     zulinyueshu: data.zulinyueshu,
     zongjia: data.zongjia,

});
//ss读取
let c = this.data
this.setData({
zongjia: c.chuzujiage*c.zulinyueshu.toFixed(2),
});
this.zongjia()

}



// ss读取
let sessionReadArr=[]
    let yonghuming= getApp().globalData.userInfo.yonghuming
    ro.yonghuming=true
    this.setData({
            yonghuming,
    })
    sessionReadArr.push('yonghuming')
    let yonghuxingming= getApp().globalData.userInfo.yonghuxingming
    ro.yonghuxingming=true
    this.setData({
            yonghuxingming,
    })
    sessionReadArr.push('yonghuxingming')

this.setData({
cross:options?.cross,
ro,
id,
 sessionReadArr

})




},

getUUID () {
return new Date().getTime();
},
onUnload: function () {
console.log('页面被卸载，执行销毁操作');
},
onShow() {










this.setData({
        chuzushijian:utils.getCurrentDate("yMDhms")
})




this.zongjia()
},



zongjia() {
let c = this.data.ruleForm
let a = c.chuzujiage*c.zulinyueshu
this.setData({
'ruleForm.zongjia' : a.toFixed(2)
})
console.log('ruleForm.zongjia',ruleForm.zongjia)
},



onchuzushijianTap(){
this.setData({
    showchuzushijian: true,
})
},
chuzushijianTap(e) {
this.setData({
    chuzushijian: e.detail.data
})

},






async submit() {











if(this.data.chuzushijian=="请选择出租时间"){
this.setData({
        chuzushijian:""
})

}




    const baseURL = wx.getStorageSync('baseURL') + "/"
    const regex = new RegExp(baseURL, "g");
const obj={
    fangwumingcheng: this.data. fangwumingcheng,
    fangwuleixing: this.data. fangwuleixing,
    fangwumianji: this.data. fangwumianji,
    fangwudizhi: this.data. fangwudizhi,
    chuzujiage: this.data. chuzujiage,
    jingjirenzhanghao: this.data. jingjirenzhanghao,
    jingjirenxingming: this.data. jingjirenxingming,
    yonghuming: this.data. yonghuming,
    yonghuxingming: this.data. yonghuxingming,
    chuzushijian: this.data. chuzushijian,
    ispay: this.data. ispay,
    zulinyueshu: this.data. zulinyueshu,
    zongjia: this.data. zongjia,
}
const detailId= getApp().globalData.detailId
const tableName= `zufangxinxi`

//跨表计算判断
    var obj2;
    var  ruleForm=obj
    obj2 = ruleForm
    this.data.refid==""? ruleForm['refid']= getApp().globalData.detailId:""
    ruleForm['userid']=getApp().globalData.userInfo.id
    var userInfo=getApp().globalData.userInfo


const sessionReadArr=this.data.sessionReadArr
                            ruleForm['fangwumingcheng']=this.data.fangwumingcheng
















                            ruleForm['chuzujiage']=this.data.chuzujiage







































    //更新跨表属性
    var crossuserid;
    var crossrefid;
    var crossoptnum;

    if(this.data.cross) {
        wx.setStorageSync('crossCleanType', true);
        var statusColumnName = wx.getStorageSync('statusColumnName');
        if (statusColumnName != '') {
                obj2 = wx.getStorageSync('crossObj');
            if (!statusColumnName.startsWith("[")) {
                for (var o in obj2) {
                    if (o == statusColumnName) {
                        obj2[o] = statusColumnValue;
                    }

                }
                var table = wx.getStorageSync('crossTable');
                 await update(table, obj2)
            } else {

                crossuserid =getApp().globalData.userInfo.id
                crossrefid =  this.data.id
                crossoptnum = wx.getStorageSync('statusColumnName');
                crossoptnum = crossoptnum.replace(/\[/, "").replace(/\]/, "");
                            }
        }
    }
    this.data.cross ? (crossrefid = this.data.id, crossuserid = getApp().globalData.userInfo.id) : ""

        if(crossrefid && crossuserid) {
            ruleForm['crossuserid'] = getApp().globalData.userInfo.id
            ruleForm['crossrefid'] =this.data.id

            this.setData({
                ruleForm
            })
            let params = {
                page: 1,
                limit: 10,
                crossuserid: crossuserid,
                crossrefid: crossrefid,
            }
                        const tips = wx.getStorageSync('tips')
            let corssRes = await list(`zufangxinxi`, params)
            crossoptnum = wx.getStorageSync('statusColumnName');
            crossoptnum = crossoptnum.match(/\d+/g);
            if (corssRes.data.total >= parseInt(crossoptnum)) {
                wx.showToast({
                    icon: "none",
                    title: tips,
                })
                                wx.removeStorageSync('crossCleanType');
                return ;
            }
            else {


//跨表计算
if (ruleForm.id) {
await update(`zufangxinxi`, ruleForm)
}
else {
await add(`zufangxinxi`, ruleForm)
            }
        }


        }
        else {


//跨表计算
if (ruleForm.id) {
await update(`zufangxinxi`, ruleForm)
}
else {
await add(`zufangxinxi`, ruleForm)
            }
        }
getApp().globalData.editorContent=''
wx.showToast({
title: '提交成功',
icon: "none"
})

            const preId = getApp().globalData.detailId
            let res = await detail(table, preId)
            getApp().globalData.detailList = res.data
            wx.navigateBack({
                delta: 1,
                complete: () => {
                    // 触发事件通知，传递需要更新的数据
                    const pages = getCurrentPages();
                    if (pages.length >= 1) {
                        const prePage = pages[pages.length - 1];
                        prePage.onLoad(); //
                    }
                }
            })













 },

onHide() {

},

/**
* 生命周期函数--监听页面卸载
*/
onUnload() {

},


/**
* 页面相关事件处理函数--监听用户下拉动作
*/
onPullDownRefresh() {

},

/**
* 页面上拉触底事件的处理函数
*/
onReachBottom() {

},

/**
* 用户点击右上角分享
*/
onShareAppMessage() {

}
})