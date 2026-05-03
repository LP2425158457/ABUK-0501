var clock;
var nums = 119; //获取验证码剩余等待时间
var emailnums = 119;
var isTel = true;//手机验证
var disabledTel = true; // 暂时取消手机验证方式
var guid = "";
var datacenter = "";
var setps = "one";
var inquerypara = "";
var authenType = "";
var authentications = {
    Tel: "0",
    Mai: "1",
    DynPsd: "2",
    ThirdDynPsd: "4"
};
// 获取地址栏参数
$(document).ready(function () {
    KD.cookie.clear("kdservice-sessionid");
    sessionStorage.removeItem("userEmail");
    sessionStorage.removeItem("userPhone");
    var  usersetp=JSON.parse(localStorage.getItem("usersetp"));
    setps = "one";//不需要记录第几步，和需求沟通后确定，去掉刘帅该功能
    if ( !usersetp && 
        JSON.parse(localStorage.getItem("userLink")) != null && 
        JSON.parse(localStorage.getItem("stepdate")) != null) {
        var userLink = JSON.parse(localStorage.getItem("userLink"));
        var date = JSON.parse(localStorage.getItem("stepdate"));
        var localaddress =  JSON.parse(localStorage.getItem("localaddress"));
        if (usersetp.setp = "two") {
            setps = "two";
        }
        if (new Date().getTime() - date.time > 60 * 1000 * 2) {
            clearStorage();
        } else if (GetUrlString("p3") != localaddress.localaddress) {
            clearStorage();
        } else {
            var phone = disabledTel ? '' : userLink.phone;
            changeCss(phone, userLink.email);
            $("#lock").attr("disabled", false);
            $(".username").text(usersetp.username);
            guid = usersetp.Guid;
        }
    }
    $(".setps").addClass("setpslang-"+GetUrlString("p2"));
})
function clearStorage() {
    localStorage.removeItem("userLink");
    localStorage.removeItem("usersetp");
    localStorage.removeItem("stepdate");
    localStorage.removeItem("localaddress");
    setps = "one";
}
$(document).keyup(function (event) {
    if (event.keyCode == 13) {
        if (setps == "one") {
            setpOne();
        } else if (setps == "two") {
            checkcode();
        } else if (setps == "three") {
            setEnd();
        }
    }
});
function GetUrlString(paraName) {
    if (!inquerypara) {
        var url = document.location.toString();
        var arrObj = url.split("?");
        if (arrObj.length > 1) {
            inquerypara = arrObj[1].replace('p=', '');
        }
        if (inquerypara && KD.isBase64Str(inquerypara)) {
            inquerypara = KD.base64Decode(inquerypara);
        }
    }
    if (inquerypara) {
        return GetUrlStringCore(paraName, inquerypara);
    }
    else {
        return "";
    }
}
function GetUrlStringCore(paraName, urlq) {
    var arrPara = urlq.split("&");
    var arr;
    for (var i = 0; i < arrPara.length; i++) {
        arr = arrPara[i].split("=");
        if (arr != null && arr[0] == paraName) {
            return decodeURIComponent(arr[1]);
        }
    }
    return "";
}
function forgetPasswordComplete() {
    var dicret = GetUrlString("p5");
    if (dicret) {
        $(location).attr("href", dicret);
        return;
    }
    if (!KD.isIeBrowser()) {
        $(location).attr("href", "./index.aspx");
    } else {
        //用 ie 浏览器打开的是html5环境
        if (GetUrlString("p4").toString().indexOf("16") != -1) {
            $(location).attr("href", "./index.aspx");
        } else {
            $(location).attr("href", "../silverlight/index.aspx");
        }
    }
}

$(document).ready(function () {
    //英文环境下调整布局 $(".checkCode").css("right", "77px");
    if (GetUrlString("p2") == "1033") {
        $("#loginaccount,#checkaccount,#setnewpassword").css("width", "104px").css("margin-left", "-13px");
        //$("#check-code").css("letter-spacing", "0").css("margin", "0 35px 0 10.5px");
        $("#makesure").css("margin-left", "147px");
        //$(".newpassword").css("margin", "0 32px 0 17px");
       // $(".login-account").css("margin-left", "20px");
        //$(".repeatnewpassword").css("margin", "0px 36px 0px -57px");
        $("#codeinput").css("width", "219px");
        //$("#get-checknumber").css("right", "-64px");
        $("#checkresetpass").css("margin", "15px 0 0 329px");
    }
});
$(document).ready(function () {
    $('head').append('<script src="Script/LangRes/MlResource_' + encodeStr(GetUrlString("p2")) + '.js"></script>');
    $(".datacenter").text(GetUrlString("p0"));
    $("#username").val(GetUrlString("p3"));
    changeCode();
    $("#password,#repeatpass").focus(function () {
        $(".resetfalse").text("");
    });
    ResManager.setLanguage(GetUrlString("p2"));
    $(document).attr("title", ResManager.LoadKDString("忘记密码", "002014000004304"));
    $("#username").attr("placeHolder", ResManager.LoadKDString("仅适用于命名用户身份的用户", "002099000004491"))
    $(".forgetpassword").text(ResManager.LoadKDString("修改密码", "0025372030032502"));
    $("#loginaccount").text(ResManager.LoadKDString("填写帐号", "002014000004306"));
    $("#checkaccount").text(ResManager.LoadKDString("身份验证", "002014000004307"));
    $("#setnewpassword").text(ResManager.LoadKDString("设置新密码", "002014000004308"));
    $("#success").text(ResManager.LoadKDString("完成", "002014030021537"));
    $(".logindatacenter").text(ResManager.LoadKDString("登录数据中心：", "002014000004309"))
    $(".login-account").text(ResManager.LoadKDString("登录帐号：", "002014000004310"));
    $("#check-code").text(ResManager.LoadKDString("验证码：", "002014000004311"));
    $(".codeNumber").attr("placeholder", ResManager.LoadKDString("验证码", "0991733000004019"));
    $("#makesure").text(ResManager.LoadKDString("下一步", "0025710030032403"));
    $(".tips").text(ResManager.LoadKDString("本次操作需要您通过以下方式确认身份", "002014000004312"));
    $("#get-checknumber").text(ResManager.LoadKDString("获取验证码", "002014000004313"));
    $("#getnumber").text(ResManager.LoadKDString("获取验证码", "002014000004313"));
    $("#codeinput").attr("placeholder", ResManager.LoadKDString("请输入验证码", "002014000004314"));
    $("#lock").text(ResManager.LoadKDString("下一步", "0991733000003896"));
    $(".forget").text(ResManager.LoadKDString("记不清了?", "002014000004315"));
    $(".newpassword").text(ResManager.LoadKDString("新密码", "002014000004316") + "：");
    $(".repeatnewpassword").text(ResManager.LoadKDString("新密码确认:", "002014000004317"));
    //$("#password").attr("placeholder", ResManager.LoadKDString("请输入6-20位含数字的密码", "002014000004318"))
    $("#checkresetpass").text(ResManager.LoadKDString("确定", "0991733000003896"));
    $(".validate-only-email-instructions").text(ResManager.LoadKDString("说明：", "0025710030034212"));
    $(".validate-only-email-desc1 span").text(ResManager.LoadKDString("您可以通过邮箱验证码、动态密码或第三方消息的方式找回密码。", "00214298030059043"));
    $(".validate-only-email-desc2").hide();
    $(".validate-only-email-desc2 span").text(ResManager.LoadKDString("您可以通过邮箱验证码或动态密码的方式找回密码。", "00214298000011292"));
    $(".validate-only-email-link span").text(ResManager.LoadKDString("2、点击查看社区知识：", "00214298000006721"));
    $(".validate-only-email-link a").text(ResManager.LoadKDString("《金蝶AI星空启用找回密码指南》", "00214298000006669"));
    // 解决 chrome 下 autocomplete="off" 不生效
    // $("#password,#repeatpass").off("click").on("click", function () {
    //     $(this).attr("type", "password");
    // });
});


//验证账号在数据中心是否存在
function setpOne() {
    if (isNull($("#username").val())) {
        $(".errormesage").text(ResManager.LoadKDString('请输入登录帐号。', "00212835000004219"));
        return false;
    }
    if (isNull($("#codeNumber").val())) {
        $(".errormesage").text(ResManager.LoadKDString('请输入验证码。', "0025372030032867"));
        return false;
    }
    var data = {
        "userName": $("#username").val(), "dbid": GetUrlString("p1"),
        "inputCode": $(".codeNumber").val(),
        lcid:GetUrlString("p2")
    }
    //验证用户名
    $.ajax({
        url: "../Kingdee.BOS.WebApi.ServicesStub.UserService.CheckUserName.common.kdsvc",
        type: "post",
        dataType: "json",
        contentType: 'text/json',
        data: navigator.userAgent.indexOf('Firefox') >= 0 ? data : JSON.stringify(data),
        success: function (data) {
            //验证失败
            if (data.Successful == false) {
                $(".errormesage").text(data.Message);
                $(".codeNumber").val("");
                changeCode();
            } else {
                if (KD.isEmpty(data.Result)) {
                    var cacheData = KD.isArray(data) ? data[0] : data;
                    var cacheparams = cacheData.params;
                    var cacheparam = KD.isArray(cacheparams) ? cacheparams[0] : cacheparams;
                    var message = cacheparam["msg"];
                    $(".errormesage").text(message);
                } else {
                    authenType = data.Result.Methor;
                    if (authenType == authentications.ThirdDynPsd) {
                        isTel = true;
                        disabledTel = false;
                    }
                    var PhoneNumber = disabledTel ? '' : data.Result.PhoneNumber;
                    changeCss(PhoneNumber, data.Result.MailAddress);
                    var userLinkObj = { "phone": data.Result.PhoneNumber, "email": data.Result.MailAddress };
                    localStorage.setItem("userLink", JSON.stringify(userLinkObj));//要单独写，严格依法的浏览器会报
                    guid = data.Result.Guid;
                    username = $("#username").val();
                    datacenter = $(".datacenter").text();
                    setps = "two";
                }
            }
        }
    });
}

function isNull(str) {
    if (str == "") return true;
    var regu = "^[ ]+$";
    var re = new RegExp(regu);
    return re.test(str);
}
function changeCss(PhoneNumber, MailAddress) {
    // 处理样式
    $(".username").text($("#username").val());
    $("#setp1").removeClass("line");
    $("#setp1").addClass("sucline");
    $(".onesetp").removeClass("setp-num1").addClass("ok");
    $(".setptextone").text("");
    $("#chage-way").text(ResManager.LoadKDString('更换为邮箱验证方式', "002014000004319"));
    $(".setp-num2").removeClass("setp-num2").addClass("bordercolor");
    // 用户未绑定邮箱或手机
    if (PhoneNumber == "") {
        $(".tel").text(MailAddress);
        //$(".phone").text(ResManager.LoadKDString("请输入您绑定的邮箱：", "002014000004324"));
        $(".phone").text(ResManager.LoadKDString("已绑定邮箱号：", "002099000004403"));
        $(".inputphone").text(ResManager.LoadKDString("输入完整邮箱号：", "002099000004399"));
        $("#forget").css("display", "none");
        isTel = false;
    } else if (MailAddress == "") {
        $(".tel").text(PhoneNumber);
        //$(".phone").text(ResManager.LoadKDString("请输入您绑定的手机号：", "002014000004321"));
        $(".phone").text(ResManager.LoadKDString("已绑定手机号：", "002099000004397"));
        $(".inputphone").text(ResManager.LoadKDString("输入完整手机号：", "002099000004398"));
        $("#forget").css("display", "none");
        isTel = true;
    } else {
        $("#forget").css("display", "none");
    }
    //邮箱和手机号都绑定情况下，手机号优先
    if (PhoneNumber != "" && MailAddress != "") {
        $(".inputphone").text(ResManager.LoadKDString("输入完整手机号：", "002099000004398"));
        $(".phone").text(ResManager.LoadKDString("已绑定手机号：", "002099000004397"));
        $(".tel").text(PhoneNumber);
    }
    $(".inputcode").text(ResManager.LoadKDString("输入验证码：", "002099000004400"));

    if (authenType == authentications.DynPsd) {
        $("#twoform #user-tel").hide();
        $("#twoform .tel-input").hide();
        $("#twoform .inputcode").text(ResManager.LoadKDString("动态密码：", "00214298000009389"));
        $("#twoform #codeinput").attr("placeholder", ResManager.LoadKDString("请输入动态密码", "00214298000010450"));
        $("#twoform #get-checknumber").hide();
    } else if (authenType == authentications.ThirdDynPsd) {
        $(".phone").text(ResManager.LoadKDString("已绑定手机号：", "002099000004397"));
        $(".inputphone").text(ResManager.LoadKDString("输入完整手机号：", "002099000004398"));
        $("#twoform .tel-input").show();
        $("#twoform #get-checknumber").show();
    }
    $("#twoform .validate-only-email-desc2").show();
    $("#twoform .validate-only-email-desc2 span").text(ResManager.LoadKDString("1、您可以通过邮箱验证码、动态密码或第三方消息的方式找回密码。", "00214298000011665"));
    $("#twoform .validate-only-email-link span").text(ResManager.LoadKDString("2、点击查看社区知识：", "00214298000006721"));

    $("#oneform").css("display", "none");
    $("#twoform").css("display", "block");
}

function setpTwo(isSend) {
    if (authenType == authentications.DynPsd) {
        var checkval = $("#twoform #codeinput").val();
        if (isNull(checkval)) {
            $(".errormesagethree").text(ResManager.LoadKDString('请输入动态密码。', "00214298000011246"));
            return false;
        } else {
            return true;
        }
    }

    if (isNull($("#user-input").val())) {
        if (isTel && !disabledTel) {
            $(".errormesagetwo").text(ResManager.LoadKDString('请输入手机号。', "00212835000004222"));
        } else {
            $(".errormesagetwo").text(ResManager.LoadKDString('请输入邮箱。', "00212835000004226"));
        }
        return false;
    }
    var isChecked = false;
    //校验手机or邮箱
    var data = (isTel == true && !disabledTel) ? { "inputPhone": $("#user-input").val(), "guid": guid } : { "inputMail": $("#user-input").val(), "Guid": guid }
    var checkUrl = (isTel == true && !disabledTel) ? "../Kingdee.BOS.WebApi.ServicesStub.UserService.CheckPhoneNum.common.kdsvc" : "../Kingdee.BOS.WebApi.ServicesStub.UserService.CheckMailAddress.common.kdsvc"
    $.ajax({
        url: checkUrl,
        type: "post",
        dataType: "json",
        async: false,
        contentType: 'application/json',
        data: navigator.userAgent.indexOf('Firefox') >= 0 ? data : JSON.stringify(data),
        success: function (res) {
            //校验失败
            if (res.Successful == false) {
                if (isTel && !disabledTel) {
                    $(".forget").text(ResManager.LoadKDString("短信用不了?", "002014000004322"));
                } else {
                    $(".forget").text(ResManager.LoadKDString("邮箱用不了?", "002014000004323"));
                }
                $(".errormesagetwo").text(res.Message);
                $("#user-input").attr("style", "border:1px solid rgba(255,55,55,1);");
                isChecked = false;
            } else {
                $("#user-input").attr("style", "border:1px solid #ccc")
                $(".errormesagetwo").text("");
                $("#codeinput").attr("onfocus", "clearerrmeassage()");
                if (!isSend) {
                    sendCode();
                }
                isChecked = true;
            }
        }
    });
    if (JSON.parse(localStorage.getItem("userLink")).email == "" || JSON.parse(localStorage.getItem("userLink")).phone == "") {
        $("#forget").css("display", "none");
    }
    return isChecked;
}

//获取短信or邮件验证码
function sendCode() {
    if (GetUrlString("p2") == "1033") {
        $("#codeinput").css("width", "229px");
        //$("#get-checknumber").css("right", "-64px");
        //$(".inputphone").css('margin-left',"-18px");
    } else {
        $("#codeinput").css("width", "147px");
    }
    $(".errormesagethree").text("");
    $(".tel-admin").text("");
    if (isTel && !disabledTel) {
        $("#get-checknumber").text(ResManager.LoadKDString("发送中,请稍后...", "002014000004325"));
        $("#get-checknumber").attr("disabled", true);
    } else {
        $("#getnumber").text(ResManager.LoadKDString("发送中,请稍后...", "002014000004325"));
        $("#getnumber").attr("disabled", true);
    }
    $("#chage-way").attr("onclick", null);
    $("#chage-way").css("cursor", "no-drop");
    var data = { "guid": guid };
    var checkUrl = (isTel == true && !disabledTel) ? "../Kingdee.BOS.WebApi.ServicesStub.UserService.SendPhoneIdentiCode.common.kdsvc" : "../Kingdee.BOS.WebApi.ServicesStub.UserService.SendMailIdentiCode.common.kdsvc";
    $.ajax({
        url: checkUrl,
        type: "post",
        dataType: "json",
        contentType: 'application/json',
        data: navigator.userAgent.indexOf('Firefox') >= 0 ? data : JSON.stringify(data),
        success: function (res) {
            $(".times").text(res.Result.ChanceComment);
            //发送成功
            if (res.Successful == true) {
                //剩余次数
                if (isTel && !disabledTel) {
                    $("#get-checknumber").text(nums +" "+ ResManager.LoadKDString("秒后可重新获取", "002014000004326"));
                    clock = setInterval(doTimes, 1000);
                    $("#get-checknumber").css("display", "inline-block");
                    $("#getnumber").css("display", "none");
                } else {
                    if (res.Result && res.Result.Seconds) {
                        var seconds = parseInt(res.Result.Seconds);
                        if (!KD.isNaN(seconds)) {
                            emailnums = seconds;
                        }
                    }
                    $("#getnumber").text(emailnums +" "+ ResManager.LoadKDString("秒后可重新获取", "002014000004326"));
                    clocktwo = setInterval(doEmailTimes, 1000);
                    $("#get-checknumber").css("display", "none");
                    $("#getnumber").css("display", "inline-block");
                }
                var setp = { "username": $(".username").text(), "datacenter": datacenter, "setp": "two", "Guid": guid };
                localStorage.setItem("usersetp", JSON.stringify(setp));
                var curTime = new Date().getTime();
                var date = { "time": curTime };
                localStorage.setItem("stepdate", JSON.stringify(date));
                var local = {"localaddress":GetUrlString("p3")};
                localStorage.setItem("localaddress", JSON.stringify(local));
            } else {
                if(isTel && !disabledTel){
                    $("#get-checknumber").attr("disabled", false);
                    $("#get-checknumber").text(ResManager.LoadKDString("获取验证码", "002014000004313"));
                }else{
                    $("#getnumber").attr("disabled", false);
                    $("#getnumber").text(ResManager.LoadKDString("获取验证码", "002014000004313"));
                }
                $(".errormesagethree").text(res.Message);
                if (res.Result.Chance == 0) {
                    $(".errormesagethree").text(ResManager.LoadKDString("当天剩余次数不足,请联系管理员协助重置密码", "002014000004328"));
                }
            }
            if (GetUrlString("p2") == "1033") {
                $("#codeinput").css("width", "229px");
                //$("#get-checknumber").css("right", "-64px");
                //$("#getnumber").css("right", "-16px");
            } else {
                $("#codeinput").css("width", "174px");
            }
            $("#chage-way").attr("onclick", "change()");
            $("#chage-way").css("cursor", "pointer");
        }
    })
}

function checkcode() {
    if (!setpTwo(true)) {
        return false;
    }
    if (isNull($("#codeinput").val())) {
        $(".errormesagethree").text(ResManager.LoadKDString('请输入验证码。', "0025372030032867"));
        return false;
    }
    // 校验验证码  
    var data = (isTel == true && !disabledTel) ? { "phoneOrMail": "0", "guid": guid, "inputCode": $("#codeinput").val() }
        : { "phoneOrMail": "1", "guid": guid, "inputCode": $("#codeinput").val() };
    if (authenType == authentications.DynPsd) {
        data.phoneOrMail = authentications.DynPsd;
    }
    $.ajax({
        url: "../Kingdee.BOS.WebApi.ServicesStub.UserService.CheckIdentiCode.common.kdsvc",
        type: "post",
        dataType: "json",
        contentType: 'application/json',
        data: navigator.userAgent.indexOf('Firefox') >= 0 ? data : JSON.stringify(data),
        success: function (res) {
            if (res.Successful == true) {
                $("#setp2").removeClass("line");
                $("#twoform").css("display", "none");
                $("#threeform").css("display", "block");
                $("#setp2").addClass("sucline");
                $(".twosetp").removeClass("bordercolor").addClass("ok");
                $(".threesetp").addClass("bordercolor").removeClass("setp-num3");
                $(".setptexttwo").text("");
                $("#password").attr("placeholder",ResManager.LoadKDString("请输入新密码","002014030005611"));
                $("#passwordMessage").text(res.Message).attr('title',res.Message);
                $("#repeatpass").attr("placeholder", ResManager.LoadKDString("请再次输入新密码", "00212835000004409"));
                //校验通过，清除缓存
                localStorage.removeItem("userLink");
                localStorage.removeItem("usersetp");
                localStorage.removeItem("stepdate");
                sessionStorage.removeItem("userEmail");
                sessionStorage.removeItem("userPhone");
                setps = "three";
            } else {
                $(".errormesagethree").text(res.Message);
                $("#codeinput").val("")
            }
        }
    });

}
function setEnd() {
    if (isNull($("#password").val()) || isNull($("#repeatpass").val())) {
        $(".resetfalse").text(ResManager.LoadKDString('输入密码为空。', "00212835000004236"));
        return false;
    }
    if ($("#password").val() != $("#repeatpass").val()) {
        $(".resetfalse").text(ResManager.LoadKDString('两个密码不一致，请重新输入。', "00212835000004237"));
        return false;
    }
    $("#checkresetpass").attr("disabled", true);
    var dbId = GetUrlString("p1");
    var callBack = function (para) {
        var rsaCallBack = function (rsapara) {
            rsapara = rsapara || {};
            if (rsapara.isSuccess) {
                var psd = rsapara.code;
                var data = {
                    "newPassword": psd,
                    "confirmPassword": psd,
                    "guid": guid,
                    'clientType': GetUrlString("p4"),
                    'sendMethor': isTel && !disabledTel ? 0 : 1,
                    'passwordIsEncrypted': rsapara.passwordIsEncrypted != false,
                };
                $.ajax({
                    url: "../Kingdee.BOS.WebApi.ServicesStub.UserService.ResetPassword.common.kdsvc",
                    type: "post",
                    dataType: "json",
                    contentType: 'application/json',
                    data: navigator.userAgent.indexOf('Firefox') >= 0 ? data : JSON.stringify(data),
                    success: function (res) {
                        if (res.Successful == true) {
                            $("#setp3").removeClass("line2");
                            $(".endsetp").css("display", "block")
                            $("#threeform").css("display", "none")
                            $("#setp3").addClass("sucline2");
                            $(".threesetp").removeClass("setp-num2").addClass("ok");
                            $(".setptextthree").text("");
                            $(".threesetp").removeClass("bordercolor");
                            $(".foursetp").addClass("bordercolor").removeClass("setp-num4");
                            $(".success p").text(ResManager.LoadKDString("密码修改完成", "002099000004404"));
                            $(".usenewpassword").text(ResManager.LoadKDString("您已经完成金蝶AI星空密码的修改,可以使用新密码登录了", "002014000004305"));
                            $("#gotologin").text(ResManager.LoadKDString("返回登录", "00214105000004513"));
                            //gui端 隐藏 '去登陆' 按钮
                            if (GetUrlString("p4") == "1") {
                                $("#gotologin").css("display", "none");
                                $(".usenewpassword").text(ResManager.LoadKDString("您已经完成金蝶AI星空密码的修改,请前往客户端使用新密码登录", "002099000004405"));
                            }
                        } else {
                            $(".resetfalse").text(res.Message);
                            $("#password").val("");
                            $("#repeatpass").val("");
                        }
                        $("#checkresetpass").attr("disabled", false);
                    }
                });
            } else {
                $(".errormesage").text(para.desc);
            }
        }
        var psdStr = $("#password").val();
        if (para) {
            window.getRsaEncodeData(psdStr, para, rsaCallBack);
        } else {
            var p = psdStr;
            var dvc = { u: "", p: p };
            var psdeEncodeVal = window.getKDCipherTextEncodeData ? window.getKDCipherTextEncodeData(dvc) : psdStr;
            var encodeValStr = KD.stringify({ a: psdeEncodeVal });
            var para = {
                isSuccess: true,
                code: encodeValStr,
                passwordIsEncrypted: true,
            };
            rsaCallBack(para);
        }
    }

    _getAccountPublicKey(dbId, callBack);
}

function change() {
    $(".times").text("");
    $("#codeinput").val("");
    $(".errormesagethree").text("");
    $(".errormesagetwo").text("");
    $("#user-tel").css("display", "block");
    // $("#user-input").val("");
    if (isTel && !disabledTel) {
        $("#get-checknumber").css("display", "none");
        $("#getnumber").css("display", "inline-block");
        var email = JSON.parse(localStorage.getItem("userLink")).email;
        $(".phone").text(ResManager.LoadKDString("已绑定邮箱号：", "002099000004403"));
        $(".tel").text(email);
        $(".inputphone").text(ResManager.LoadKDString("输入完整邮箱号：", "002099000004399"));
        $("#chage-way").text(ResManager.LoadKDString("更换为手机短信方式", "002014000004320"));
        var userphone = { "phone": $("#user-input").val() };
        sessionStorage.setItem("userPhone", JSON.stringify(userphone));
        if (sessionStorage.getItem("userEmail") != null) {
            $("#user-input").val(JSON.parse(sessionStorage.getItem("userEmail")).useremail);
        } else {
            $("#user-input").val("");
        }
        isTel = false;
    } else {
        $("#get-checknumber").css("display", "inline-block");
        $("#getnumber").css("display", "none");
        var phone = JSON.parse(localStorage.getItem("userLink")).phone;
        $(".phone").text(ResManager.LoadKDString("已绑定手机号：", "002099000004397"));
        $(".tel").text(phone)
        $(".inputphone").text(ResManager.LoadKDString("输入完整手机号：", "002099000004398"));
        $("#chage-way").text(ResManager.LoadKDString('更换为邮箱验证方式', "002014000004319"));
        var useremail = { "useremail": $("#user-input").val() };
        sessionStorage.setItem("userEmail", JSON.stringify(useremail));
        if (sessionStorage.getItem("userPhone") != null) {
            $("#user-input").val(JSON.parse(sessionStorage.getItem("userPhone")).phone);
        } else {
            $("#user-input").val("");
        }
        isTel = true;
    }
    $("#user-input").attr("style", "border:1px solid #ccc");
    $(".forget").text(ResManager.LoadKDString("记不清了?", "002014000004315"));
}

function changeborder() {
    $("#user-input").attr("style", "border:1px solid #ccc");
    $(".errormesagetwo").text("");
    $(".errormesagethree").text("");
}
function clearerrmeassage() {
    $(".errormesagethree").text("");
}

function doTimes() {
    nums--;
    if (nums > 0) {
        $("#get-checknumber").text(nums +" "+ ResManager.LoadKDString("秒后可重新获取", "00212835000004336"));
    } else {
        clearInterval(clock);
        $("#get-checknumber").attr("disabled", false);
        $("#get-checknumber").text(ResManager.LoadKDString("获取验证码", "002014000004313"));
        nums = 119;
    }
}

function doEmailTimes() {
    emailnums--;
    if (emailnums > 0) {
        $("#getnumber").text(emailnums +" "+  ResManager.LoadKDString("秒后可重新获取", "00212835000004336"));
    } else {
        clearInterval(clocktwo);
        $("#getnumber").attr("disabled", false);
        $("#getnumber").text(ResManager.LoadKDString("获取验证码", "002014000004313"));
        emailnums = 119;
    }
}
function changeCode() {
    $.ajax({
        url: "../Kingdee.BOS.WebApi.ServicesStub.UserService.GetVImageInfo4CookieOnly.common.kdsvc",
        type: "post",
        dataType: "json",
        contentType: 'application/json',
        success: function (data) {
            $(".checkCode").attr("src", "data:image/png;base64," + data.imageData);
        }
    });
}

function encodeStr(str) {
    var coder = __getHtmlCoder();
    coder.appendChild(document.createTextNode(str));
    var ret = coder.innerHTML;
    coder.innerHTML = '';
    return ret;
}

function __getHtmlCoder() {
    var ret = window.KDHtmlCoder;
    if (!ret) {
        ret = document.createElement('span');
        window.KDHtmlCoder = ret;
    }
    return ret;
}

function decodeStr(str) {
    var coder = __getHtmlCoder();
    coder.innerHTML = str;
    var ret = coder.innerText || coder.extContent;
    coder.innerHTML = '';
    return ret;
}

function _getAccountPublicKey(dbId, callBackEv) {
    var scope = {
        callback: callBackEv
    };
    var data = {
        dbid: dbId
    };
    $.ajax({
        scope: scope,
        url: "../Kingdee.BOS.ServiceFacade.ServicesStub.User.UserService.GetPublicKeyInfo.common.kdsvc",
        type: "post",
        //dataType: "json",
        contentType: _getContentType(),
        data: navigator.userAgent.indexOf('Firefox') >= 0 ? data : JSON.stringify(data),
        success: function (data) {
            var pubKey = "";
            if (!KD.isEmpty(data)) {
                pubKey = KD.getCipherTextDecode(data);
            }
            if (this.scope && this.scope.callback) {
                this.scope.callback(pubKey);
            }
        },
        error: function (data) {
            $(".errormesage").text(ResManager.LoadKDString("获取金蝶AI星空账号加密公钥失败，因为：", "0991733000010361") + data);
        },
    });
}

function _getContentType() {
    var type = "text/json"; //"application/json",
    if (KD.runInFirefox == undefined) {
        var bt = KD.getCurrentBrowsType();
        KD.runInFirefox = (bt.type == "firefox");
    }
    if (KD.runInFirefox) {
        type = "application/x-www-form-urlencoded";
    }
    return type;
}