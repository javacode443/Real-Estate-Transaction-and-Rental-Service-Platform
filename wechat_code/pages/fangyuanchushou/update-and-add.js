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
    fangwutupian:"",
        fangwuleixingList:"${column.customize}".split(','),
        fangwuleixingIndex:null,
    fangwumianji:"",
    fangwudizhi:"",
    xiaoshoujiage:"",
    jingjirenzhanghao:"",
    jingjirenxingming:"",
    mendian:"",
storeupnum: '0',
    dingjin:"",
zhuangtai: '未出售',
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
const fangwuleixingres = await option('fangwuleixing/fangwuleixing')
        fangwuleixingres.data.unshift('请选择房屋类型')
this.setData({
        fangwuleixingList: fangwuleixingres.data
})
this.setData({
        zhuangtaiList:  "已出售,未出售".split(',')
})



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
if(o=='fangwutupian'){
this.setData({
  fangwutupianPath :baseURL+ obj[o].split(",")[0],
})
ro.fangwutupian = true;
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
if(o=='xiaoshoujiage'){
this.setData({
  'ruleForm.xiaoshoujiage' : obj[o],
})
ro.xiaoshoujiage = true;
continue;
}
if(o=='fangwujieshao'){
this.setData({
  'ruleForm.fangwujieshao' : obj[o],
})
ro.fangwujieshao = true;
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
if(o=='mendian'){
this.setData({
  'ruleForm.mendian' : obj[o],
})
ro.mendian = true;
continue;
}
if(o=='storeupnum'){
this.setData({
  'ruleForm.storeupnum' : obj[o],
})
ro.storeupnum = true;
continue;
}
if(o=='dingjin'){
this.setData({
  'ruleForm.dingjin' : obj[o],
})
ro.dingjin = true;
continue;
}
if(o=='zhuangtai'){
this.setData({
  'ruleForm.zhuangtai' : obj[o],
})
ro.zhuangtai = true;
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
        fangwuleixingres.data.map((item, index) => {
        if (item == data.fangwuleixing) {
            this.setData({
                    fangwuleixingIndex: index,
                    fangwuleixing: item
            })
        }else if (this.data.fangwuleixingList.length == 1) {
            this.setData({
                    fangwuleixingIndex: 0,
                    fangwuleixing: v
            })
        }
    })


const  def_13=  "未出售"  ;
    this.data.zhuangtaiList.map((v, index) => {
        if (v == data.zhuangtai|| (v == def_13 && def_13 !=null)) {
            this.setData({
                    zhuangtaiIndex: index,
                    zhuangtai: v
            })
        }else if (this.data.zhuangtaiList.length == 1) {
            this.setData({
                    zhuangtaiIndex: 0,
                    zhuangtai: v,
                    zhuangtaiList:[def_13]
            })
        }
    })




const url = wx.getStorageSync("baseURL") + "/"
const detailList = data
this.setData({
detailList,
     fangwumingcheng: data.fangwumingcheng,
        fangwutupian:data?.fangwutupian?.split(',')[0],
        fangwutupianPath:baseURL+data?.fangwutupian?.split(',')[0],
     fangwumianji: data.fangwumianji,
     fangwudizhi: data.fangwudizhi,
     xiaoshoujiage: data.xiaoshoujiage,
     fangwujieshao: data.fangwujieshao,
     jingjirenzhanghao: data.jingjirenzhanghao,
     jingjirenxingming: data.jingjirenxingming,
     mendian: data.mendian,
        storeupnum: '0',

     dingjin: data.dingjin,

});
//ss读取
let c = this.data
this.setData({
});

}



// ss读取
let sessionReadArr=[]
    let jingjirenzhanghao= getApp().globalData.userInfo.jingjirenzhanghao
    ro.jingjirenzhanghao=true
    this.setData({
            jingjirenzhanghao,
    })
    sessionReadArr.push('jingjirenzhanghao')
    let jingjirenxingming= getApp().globalData.userInfo.jingjirenxingming
    ro.jingjirenxingming=true
    this.setData({
            jingjirenxingming,
    })
    sessionReadArr.push('jingjirenxingming')
    let mendian= getApp().globalData.userInfo.mendian
    ro.mendian=true
    this.setData({
            mendian,
    })
    sessionReadArr.push('mendian')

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













},





uploadfangwutupian() {
wx.chooseImage({
count: 1,
sizeType: ['compressed'],
sourceType: ['album', 'camera'],
success: async (res) => {
    const tempFilePaths = res.tempFilePaths;
    // 本地临时图片的路径
    this.setData({
            fangwutupianPath: tempFilePaths[0]
    })
    // 上传网络图片
    const baseURL = wx.getStorageSync('baseURL')
    wx.uploadFile({
        url: `${baseURL}/file/upload`,
        filePath: res.tempFilePaths[0],
        name: 'file',
        header: {
            'Token': wx.getStorageSync('token')
        },
        success: (uploadFileRes) => {
            let result = JSON.parse(uploadFileRes.data);
            // result.file是上传成功为网络图片的名称
            if (result.code == 0) {
                this.setData({
                        fangwutupian: 'upload/' + result.file
                })
            } else {
                wx.showToast({
                    title: result.msg,
                    icon: 'none',
                    duration: 2000
                });
            }
        }
    })

    this.setData({
        face: tempFilePaths[0]
    });

}
})
},
async fangwuleixingChange(e) {
    const selectedIndex = e.detail.value;
    let  fangwuleixing=this.data.fangwuleixingList[selectedIndex]
    this.setData({
            fangwuleixingIndex: selectedIndex,
            fangwuleixing
    });},
async zhuangtaiChange(e) {
    const selectedIndex = e.detail.value;
    let  zhuangtai=this.data.zhuangtaiList[selectedIndex]
    this.setData({
            zhuangtaiIndex: selectedIndex,
            zhuangtai
    });},






async submit() {















    const baseURL = wx.getStorageSync('baseURL') + "/"
    const regex = new RegExp(baseURL, "g");
const obj={
    fangwumingcheng: this.data. fangwumingcheng,
        fangwutupian:this.data.fangwutupian?.replace(regex, ""),
    fangwuleixing: this.data. fangwuleixing,
    fangwumianji: this.data. fangwumianji,
    fangwudizhi: this.data. fangwudizhi,
    xiaoshoujiage: this.data. xiaoshoujiage,
        fangwujieshao: getApp().globalData.editorContent,
    jingjirenzhanghao: this.data. jingjirenzhanghao,
    jingjirenxingming: this.data. jingjirenxingming,
    mendian: this.data. mendian,
    storeupnum: this.data. storeupnum,
    dingjin: this.data. dingjin,
    zhuangtai: this.data. zhuangtai,
}
const detailId= getApp().globalData.detailId
const tableName= `fangyuanchushou`

//跨表计算判断
    var obj2;
    var  ruleForm=obj
    obj2 = ruleForm
    this.data.refid==""? ruleForm['refid']= getApp().globalData.detailId:""
    ruleForm['userid']=getApp().globalData.userInfo.id
    var userInfo=getApp().globalData.userInfo


const sessionReadArr=this.data.sessionReadArr
                            ruleForm['fangwumingcheng']=this.data.fangwumingcheng








                            ruleForm['fangwuleixing']=this.data.fangwuleixing
    if(this.data.fangwuleixingList[this.data.fangwuleixingIndex]==undefined ){
        wx.showToast({
            icon: "none",
            title: `房屋类型不能为空`,
        })
        return
    }












                            ruleForm['xiaoshoujiage']=this.data.xiaoshoujiage








   let fangwujieshao=  getApp().globalData.editorContent
    if(fangwujieshao==='' ){
        wx.showToast({
            icon: "none",
            title: `房屋介绍不能为空`,
        })
        return
    }




















    if(this.data.zhuangtaiList[this.data.zhuangtaiIndex]==undefined ){
        wx.showToast({
            icon: "none",
            title: `状态不能为空`,
        })
        return
    }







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
            let corssRes = await list(`fangyuanchushou`, params)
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
await update(`fangyuanchushou`, ruleForm)
}
else {
await add(`fangyuanchushou`, ruleForm)
            }
        }


        }
        else {


//跨表计算
if (ruleForm.id) {
await update(`fangyuanchushou`, ruleForm)
}
else {
await add(`fangyuanchushou`, ruleForm)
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