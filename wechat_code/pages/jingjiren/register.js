
const dateUtils = require('../../utils/defautils')
const utils = require("../../utils/index.js")
const {
SendverificationCode,
register,
option,
    smscode,
follow
} = require('../../api/login.js')
const {
    levelOption,
    sheng,
} = require('../../api/index.js')
Page({
data: {
     jingjirenzhanghao:'',
     mima:'',
     jingjirenxingming:'',
   touxiang:'../../static/upload.png',
   tempPathtouxiang:'../../static/upload.png',
xingbieList:"男,女".split(','),
xingbieIndex:null,
     shouji:'',
     mendian:'',

    registerContainerClass: "",

},

async onLoad() {










},
onUnload() {
},
async onShow() {





    this.setData({
            xingbieList:  "男,女".split(',')
    })




    const  mendian = await option('mendian/mendian')
    this.setData({
            mendianList: mendian.data
    })

},







async  register(){
if (this.data.jingjirenzhanghao == "") {
wx.showToast({
title: '请输入经纪人账号',
icon: "none"
})
return;
}
if (this.data.mima == "") {
wx.showToast({
title: '请输入密码',
icon: "none"
})
return;
}
if (this.data.mima2=="") {
wx.showToast({
title: '请输入确认密码',
icon: "none"
})
return;
}
if (this.data.mima !== this.data.mima2) {
wx.showToast({
title: '密码与确认密码不一致!!',
icon: "none"
})
return;
}









  const resultObj={
        jingjirenzhanghao:this.data.jingjirenzhanghao,
        mima:this.data.mima,
        mima2:this.data.mima2,
        jingjirenxingming:this.data.jingjirenxingming,
        touxiang:this.data.touxiang,
        xingbie: this.data.xingbieList?.length ? this.data.xingbieList[this.data.xingbieIndex] : "",
        shouji:this.data.shouji,
        mendian: this.data.mendianList?.length ? this.data.mendianList[this.data.mendianIndex] : "",
  }
    const name="jingjirenzhanghao"
    const password="mima"
    const res = await register("jingjiren", name, this.data[name],password , this.data[password], resultObj)
if (res.code == 0) {
wx.navigateTo({
url: '../login/login',
})
} else {
wx.showToast({
title: res.msg,
icon: "none"
})
}

}



});