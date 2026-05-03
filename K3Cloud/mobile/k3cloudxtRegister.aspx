<%@ Page Language="C#" AutoEventWireup="true" Inherits="Kingdee.BOS.Web.HTML.HTML_XTRegister" %>

<!DOCTYPE html>
<html>
<head id="Head1">
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=1.0,user-scalable=no" />
<%--    <meta name="apple-mobile-web-app-capable" content="yes">--%>
    <title></title>

    <script src="../js/mobile/forge.min.js" type="text/javascript"></script>
    <script src="../js/mobile/jquery/jquery.min.js" type="text/javascript"></script>
    <script src="../js/mobile/jquery/jquery-migrate.min.js" type="text/javascript"></script>
    <script src="_assets/js/clientcommon.js?v=1.0.0.0"></script>
    <script src="../js/mobile/jsxcompressor.min.js"></script>
    <script src="_assets/js/base64.min.js"></script>
    <script src="_assets/js/changepwd.js?v=1.1.09"></script>
    <script src="_assets/js/actionsheet.js?v=1.0.0"></script>

    <script src="_assets/js/layer.js" type="text/javascript"></script>
    <link href="_assets/js/skin/layer.css" rel="" />
    <link href="_assets/css/themes/default/changepwd.css?v=1.1.08" rel="stylesheet" />
    <link href="_assets/css/themes/default/actionsheet.css?v=1.0.0" rel="stylesheet" />

    <style>
        /* 重置样式 */
        html, body {
            height: 100%;
        }
        body {
            margin: 0;
            background-color: #FFFFFF;
        }
        input {
            margin: 0;
            padding: 0;
            outline: 0;
            -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
            -webkit-tap-highlight-color: transparent;
            border: none;
            border-radius: 0;
            font: inherit;
        }
        input::-webkit-input-placeholder {
            color:#ccc;
        }
        input:-moz-placeholder, input::-moz-placeholder {
            color:#ccc;
        }
        input:-ms-input-placeholder{
            color:#ccc;
        }
        a {
            color: inherit;
            text-decoration: none;
        }
        a, a:active {
            outline: 0;
            -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
            -webkit-tap-highlight-color: transparent;
        }

        .register {
            height: 100%;
        }

        .reg-container {
            padding-top: 20px;
            padding-bottom: 80px;
            box-sizing: border-box;
            min-height: 100%;
        }

        .reg-head {
            display: -webkit-flex;
            display: -ms-flexbox;
            display: flex;
            -webkit-box-align: center;
            -ms-flex-align: center;
            align-items: center;
            -webkit-box-pack: center;
            -ms-flex-pack: center;
            justify-content: center;
            width: 100%;
            height: 102px;
        }

        .reg-head > img {
            display: block;
            height: 50px;
            -o-object-fit: cover;
            object-fit: cover;
        }

        .reg-content {
            margin: 0 auto;
            padding: 0 32px;
            max-width: 400px;
        }

        .ct-type {
            margin: 0;
            padding-top: 14px;
            padding-bottom: 24px;
            line-height: 32px;
            font-size: 20px;
            font-weight: bold;
            color: #212121;
        }

        .ct-input {
            position: relative;
            display: block;
            height: 56px;
            border-bottom: 1px solid rgba(183, 188, 207, 0.8);
            box-sizing: border-box;
        }

        .ct-input > input {
            width: 100%;
            height: 100%;
            font-size: 18px;
            color: #333;
            background: transparent;
            box-sizing: border-box;
        }
        .ct-input > input[readonly] {
            color: #999;
            cursor: not-allowed;
        }

        .ct-password > input {
            padding-right: 32px;
        }

        .ct-password > label {
            position: absolute;
            right: 0;
            top: 0;
            display: block;
            width: 32px;
            height: 100%;
            background: url('./images/eye_show.png') center center no-repeat;
            background-size: 24px 24px;
        }

        .ct-password > label.hide {
            background-image: url('./images/eye_hide.png');
            background-size: 24px 24px;
        }

        .reg-foot {
            display: block;
            margin: 0 auto;
            padding: 32px;
            max-width: 400px;
            text-align: center;
        }

        .reg-foot > a {
            display: block;
            padding: 0 15px;
            line-height: 44px;
            border-radius: 4px;
            font-size: 16px;
            color: #fff;
            background: #276ff5;
            text-align: center;
            transition: all 200ms;
            cursor: pointer;
        }

        .reg-foot > a:hover {
            background: rgba(39, 111, 245, 0.8);
        }
        .reg-foot > a:active {
            opacity: 0.7;
        }

        .reg-switch {
            display: block;
            margin-top: -70px;
            line-height: 16px;
            font-size: 14px;
            color: #666;
            text-align: center;
        }
    </style>
</head>
<body>
    <article data-role="page" class="register" id="wxlogin" data-theme="k">
        <section class="reg-container">
            <header class="reg-head">
                <img class="logo" src="../images/biz/International/kingdee_icon.png"/>
            </header>
            <div class="reg-content">
                <p id="authtype" class="ct-type"><%--命名用户身份--%></p>
                <span class="ct-input">
                    <input id="registeruser" data-role="text" data-clear-btn="true" placeholder="<%--金蝶AI星空用户名--%>" />
                </span>
                <span class="ct-input ct-password">
                    <input id="userpassword" type="password" name="userpassword" data-clear-btn="true" data-role="password" placeholder="<%--请输入密码--%>"/>
                    <label class="showpw hide" data-show="0"></label>
                </span>
                <span class="ct-input">
                    <input id="dataCenter" type="text" disabled="disabled"/>
                </span>
            </div>
            <footer class="reg-foot">
                <a data-role="button" id="bindbtn" data-theme="c" onclick="kdbindingbtnClick()"><%--登录--%></a>
            </footer>
        </section>

        <sub id="regswitch" class="reg-switch" onclick="switchAuthType()"><%--切换登录方式--%></sub>
    </article>
</body>

<script type="text/javascript">
    var lcid = $.KDUtils.language.getLangLcid() || 2052;
    if (lcid == 2052 || lcid == 3076) {
        $(".logo").attr("src", "../images/biz/International/kingdee_icon.png");
    } else {
        $(".logo").attr("src", "../images/biz/International/kingdee_icon_" + lcid + ".png");
    }

    $.KDUtils.appUrl = "../";
    $("#registeruser").attr("placeholder", $.KDUtils.language.get("0025645000011779", "金蝶AI星空用户名"));
    $("#userpassword").attr("placeholder", $.KDUtils.language.get("0025645000008712", "请输入密码"));
    $("#bindbtn").text($.KDUtils.language.get("0025645030032910", "绑定"));
    $("#regswitch").text($.KDUtils.language.get("0025645030046122", "切换登录方式"));

    function kdccShowMessage(str) {
        layer.msg(str, {
            offset: 'b',
            shift: 6,
            time: 5000
        });
    }

    $(".showpw").click(function () {
        var _this = $(this);
        if (_this.attr("data-show") == "0") {
            $("#userpassword").attr("type", "text");
            $(".showpw").removeClass("hide");
            // $(".showpw").css("background", "center center / 25px auto no-repeat url(../images/mobile/bos_showpassword.png)");
            // $(".showpw").css("background-size", "contain");
            _this.attr("data-show", "1");
        }
        else {
            $("#userpassword").attr("type", "password");
            $(".showpw").addClass("hide");
            // $(".showpw").css("background", "center center / 25px auto no-repeat url(../images/mobile/bos_hidepassword.png)");
            // $(".showpw").css("background-size", "contain");
            _this.attr("data-show", "0");
        }
    });

    function kdbindingbtnClick(option) {

        //var phone = $("#phone").val();
        //if (phone == '') {
        //    kdccShowMessage("手机号码不能为空。");
        //    return;
        //}

        var userName = $("#registeruser").val();
        if (userName == '') {
            kdccShowMessage($.KDUtils.language.get("0025645000008713", "用户名不能为空。"));
            return;
        }
        var password = $("#userpassword").val();
        if (password == '') {
            kdccShowMessage($.KDUtils.language.get("0025645000008714", "密码不能为空。"));
            return;
        }

        var xtopenid = $.getUrlParam("xtopenid");
        if (xtopenid == '') {
            kdccShowMessage($.KDUtils.language.get("0025645000008715", "无法获取云之家的上下文信息，请重新登录。"));
            return;
        }

        var xteid = $.getUrlParam("xteid");
        if (xteid == '') {
            kdccShowMessage($.KDUtils.language.get("0025645000008715", "无法获取云之家的上下文信息，请重新登录。"));
            return;
        }

        var acctId = $.getUrlParam("acctId");

        if (!$("#bindbtn").hasClass("clickover")) {
            $("#bindbtn").addClass("clickover");
            var index = layer.load();
            var postData = {
                methodname: 'bindingUser',
                username: userName,
                password: password,
                xtopenid: xtopenid,
                xteid: xteid,
                acctId: acctId,
                lcid: lcid,
                authenticationType: +window.authTypeKey
            };

            // 绑定额外选项
            option = option || {}
            if (option.isVerifyPasswordTactic === false) {
                postData.isVerifyPasswordTactic = false; // 要求不修改密码
            }

            var n = {
                u: postData.username,
                p: postData.password
            };

            // 获取公钥
            getPublicKey(acctId, function(result) {
                layer.close(index)
                if (!result.success) {
                    kdccShowMessage(result.message)
                    $("#bindbtn").removeClass("clickover");
                    return
                } else {
                    var publicKey = result.publicKey
                    postData.PasswordIsEncrypted = !!publicKey
                    genEncryptReqData(postData.username, postData.password, publicKey, function(res) {
                        if(!res.success) {
                            kdccShowMessage(res.message)
                            $("#bindbtn").removeClass("clickover");
                        } else {
                            postData.customizationParameter = res.data.customizationParameter
                            delete postData.username;
                            delete postData.password;

                            var loadIndex2 = layer.load();
                            // 调用绑定接口
                            $.post("k3cloudxtRegister.aspx", postData,
                            function (data, textStatus) {
                                layer.close(loadIndex2);
                                var json = jQuery.parseJSON(data);
                                if (json.result == "Success") {
                                    // 绑定成功
                                    var url = "k3cloud.html?" +
                                    "appId=" + $.getUrlParam("appId") +
                                    "&formId=" + $.getUrlParam("formId") +
                                    "&formType=" + $.getUrlParam("formType") +
                                    "&pageId=" + $.getUrlParam("pageId") +
                                    "&menuformId=" + $.getUrlParam("menuformId") +
                                    "&menupageId=" + $.getUrlParam("menupageId") +
                                    //"&usertoken=" + $.getUrlParam("usertoken") +
                                    "&custparam=" + $.getUrlParam("custparam") +
                                    "&entryrole=" + $.getUrlParam("entryrole") +
                                    "&pkId=" + $.getUrlParam("pkId") +
                                    "&ticket=" + $.getUrlParam("ticket") +
                                    "&acctId=" + $.getUrlParam("acctId") +
                                    "&xtContent=" + encodeURIComponent($.getUrlParam("xtContent")) +
                                    "&xtSignature=" + encodeURIComponent($.getUrlParam("xtSignature"));
                                    window.location.href = url;
                                } else if (+json.result === 13474) {
                                    // 强制密码策略要求修改密码
                                    window.changePwd.open({
                                        account: userName,
                                        password: password,
                                        lcid: lcid,
                                        acctid: acctId,
                                        warningText: json.message,
                                        pwdNewPlaceholder: $.KDUtils.language.get('0025645030046123', '新111密码'),
                                        pwdConfirmPlaceholder: $.KDUtils.language.get('0025645030046124', '新密码确认'),
                                        cancelText: $.KDUtils.language.get('0025645000008692', '取消'),
                                        confirmText: $.KDUtils.language.get('0025645000008691', '确定'),
                                        validate: {
                                            relyRequired: $.KDUtils.language.get('0025645030046125', '缺少修改密码的账户信息'),
                                            newPassword: $.KDUtils.language.get('0025645030046126', '新密码不能为空'),
                                            passwordLength: $.KDUtils.language.get('0025645030046127', '密码长度不能少于6位'),
                                            confirmPassword: $.KDUtils.language.get('0025645030046128', '确认密码不能为空'),
                                            different: $.KDUtils.language.get('0025645030046129', '两次密码输入不一致'),
                                            sameAsBefore: $.KDUtils.language.get('0025645030046130', '旧密码和新密码不能相同'),
                                            errorMessage: $.KDUtils.language.get('0025645030046131', '系统异常，请检查网络设置'),
                                        },
                                        encrypt: genEncryptReqData,
                                        encryptUpData: postData.customizationParameter,
                                        publicKey: publicKey,
                                        callback: function () {
                                            kdccShowMessage($.KDUtils.language.get('0025645030046132', '修改密码成功，请重新绑定'));
                                            $("#userpassword").val('');
                                        },
                                    });
                                    $("#bindbtn").removeClass("clickover");
                                } else if (+json.result === 13475) {
                                    // 默认密码提醒是否修改密码
                                    window.changePwd.open({
                                        type: 'remind',
                                        account: userName,
                                        password: password,
                                        lcid: lcid,
                                        acctid: acctId,
                                        warningText: json.message,
                                        pwdNewPlaceholder: $.KDUtils.language.get('0025645030046123', '新密码'),
                                        pwdConfirmPlaceholder: $.KDUtils.language.get('0025645030046124', '新密码确认'),
                                        remindNoText: $.KDUtils.language.get('0025645000004695', '否'),
                                        remindYesText: $.KDUtils.language.get('0025645000004694', '是'),
                                        cancelText: $.KDUtils.language.get('0025645000008692', '取消'),
                                        confirmText: $.KDUtils.language.get('0025645000008691', '确定'),
                                        validate: {
                                            relyRequired: $.KDUtils.language.get('0025645030046125', '缺少修改密码的账户信息'),
                                            newPassword: $.KDUtils.language.get('0025645030046126', '新密码不能为空'),
                                            passwordLength: $.KDUtils.language.get('0025645030046127', '密码长度不能少于6位'),
                                            confirmPassword: $.KDUtils.language.get('0025645030046128', '确认密码不能为空'),
                                            different: $.KDUtils.language.get('0025645030046129', '两次密码输入不一致'),
                                            sameAsBefore: $.KDUtils.language.get('0025645030046130', '旧密码和新密码不能相同'),
                                            errorMessage: $.KDUtils.language.get('0025645030046131', '系统异常，请检查网络设置'),
                                        },
                                        encrypt: genEncryptReqData,
                                        encryptUpData: postData.customizationParameter,
                                        publicKey: publicKey,
                                        remindNoCb: function () {
                                            kdbindingbtnClick({ isVerifyPasswordTactic: false }); // 否-不修改密码重新绑定
                                        },
                                        callback: function () {
                                            kdccShowMessage($.KDUtils.language.get('0025645030046132', '修改密码成功，请重新绑定'));
                                            $("#userpassword").val('');
                                        },
                                    });
                                    $("#bindbtn").removeClass("clickover");
                                } else {
                                    kdccShowMessage(json.message);
                                    $("#bindbtn").removeClass("clickover");
                                }
                            });
                        }
                    })
                }
            })
        }
    }

    // 请求关键数据（username,password）加密处理
    function genEncryptReqData(username, password, publicKey, callback) {
        var resData = {
            success: false,
        }
        var n = {
            u: username,
            p: password
        }
        encodeRSA(password, publicKey, function(res) {
            if(!res.success) {
                resData.message = res.message
            } else {
                resData.success = true
                n.p = res.data || password
                n = JSON.stringify(n)
                var f5 = $.KD.GEF2(n);
                var encryptData = {}
                encryptData.customizationParameter = JSON.stringify({
                    a: f5,
                    c: encryptData.customizationParameter
                });
                resData.data = encryptData
            }
            callback(resData)
        })
    }

    function encodeRSA(data, publicKey, callback) {
        var resData = {
          success: false,
        }
        if (publicKey !== '') {
            // 秘钥加密处理
            resData.success = true
            try {
                var exPublicKey = '-----BEGIN PUBLIC KEY-----\n' + processCipherText(publicKey) + '\n-----END PUBLIC KEY-----'
                // convert a PEM-formatted public key to a Forge public key
                var forgePublicKey = window.forge.pki.publicKeyFromPem(exPublicKey)
                // encrypt data with a public key using RSAES-OAEP/SHA-256
                var encryptedData = forgePublicKey.encrypt(data, 'RSA-OAEP', {
                    md: window.forge.md.sha256.create(),
                })
                resData.data = btoa(encryptedData)
            } catch (e) {
                resData.success = false
                resData.message = e.message
                resData.data = ''
            }
        } else {
            resData.success = true
            resData.data = ''
        }
        callback(resData)
        return
    }

	// eslint-disable-next-line func-names
	function stringToUtf16beBytes(str) {
		var bytes = []
		for (var i = 0; i < str.length; i++) {
			var charCode = str.charCodeAt(i)
			if (charCode < 0x10000) {
				// BMP字符（U+0000到U+FFFF）
				// eslint-disable-next-line no-bitwise
				bytes.push(charCode >> 8) // 高字节
				// eslint-disable-next-line no-bitwise
				bytes.push(charCode & 0xFF) // 低字节
			} else {
				// 代理对（U+10000到U+10FFFF）
				charCode -= 0x10000
				// eslint-disable-next-line no-bitwise
				var highSurrogate = 0xD800 | (charCode >> 10)
				// eslint-disable-next-line no-bitwise
				var lowSurrogate = 0xDC00 | (charCode & 0x3FF)
				// eslint-disable-next-line no-bitwise
				bytes.push(highSurrogate >> 8) // 高字节
				// eslint-disable-next-line no-bitwise
				bytes.push(highSurrogate & 0xFF) // 低字节
				// eslint-disable-next-line no-bitwise
				bytes.push(lowSurrogate >> 8) // 高字节
				// eslint-disable-next-line no-bitwise
				bytes.push(lowSurrogate & 0xFF) // 低字节
			}
		}
		return bytes
	}

	// eslint-disable-next-line func-names
	function bytesToUtf16beString(bytes) {
		var str = ''
		for (var i = 0; i < bytes.length; i += 2) {
			// 读取两个字节作为一个UTF-16字符
			// eslint-disable-next-line no-bitwise
			var charCode = (bytes[i] << 8) | bytes[i + 1]
			str += String.fromCharCode(charCode)
		}
		return str
	}

	// eslint-disable-next-line func-names
	function processCipherText(CipherText) {
		if (CipherText.trim() === '') return CipherText

			// Convert the CipherText string to an array of bytes using BigEndianUnicode encoding
			var cipherBytes = stringToUtf16beBytes(CipherText)
			var cipherBytesCount = cipherBytes.length

			// Create a new array to hold the proclame bytes
			var proclaimBytes = new Uint16Array(cipherBytesCount / 2)

			// Loop through the cipher bytes, processing every 4 bytes (2 UTF-16 characters)
			for (var i = 0; i < cipherBytesCount; i += 4) {
			// Extract the relevant bytes
			var cipherByte1 = cipherBytes[i + 1]
			var cipherByte2 = cipherBytes[i + 3]

			// Perform bitwise operations to split and recombine the bytes
			// eslint-disable-next-line no-bitwise
			var lowerByte = (cipherByte1 & 0x0f) << 4
			// eslint-disable-next-line no-bitwise
			var upperByte = cipherByte1 & 0xf0
			// eslint-disable-next-line no-bitwise
			var lowerByte2 = cipherByte2 & 0x0f
			// eslint-disable-next-line no-bitwise
			var upperByte2 = (cipherByte2 & 0xf0) >> 4

			// Combine the lower and upper bytes to form the proclaim bytes
			// eslint-disable-next-line no-bitwise
			proclaimBytes[i / 2] = (lowerByte | upperByte2)
			// eslint-disable-next-line no-bitwise
			proclaimBytes[i / 2 + 1] = (upperByte | lowerByte2)
		}

		// Convert the proclaim bytes back to a string using BigEndianUnicode encoding
		// eslint-disable-next-line no-use-before-define
		return bytesToUtf16beString(proclaimBytes)
	}

    // 获取公钥
    function getPublicKey(dbid, callback) {
        setTimeout(function() { // 保证加载动画居中正常显示
            $.post("../Kingdee.BOS.ServiceFacade.ServicesStub.User.UserService.GetMobilePublicKeyInfo.common.kdsvc", {
                dbid: dbid,
            }, function (res, textStatus) {
				var json = jQuery.parseJSON(res)
                if (json && json.Successful) {
                    var data = json.Result || '';
                    callback({
                        success: true,
                        publicKey: data,
                    });
                } else {
                    callback({
                        success: false,
                        publicKey: null,
                        message: json.Message,
                    });
                }
            });
        }, 100)
    }

    // 获取数据中心及认证方式集
    function getDataBase(callback) {
        setTimeout(function() { // 保证加载动画居中正常显示
            var index = layer.load();
            var acctId = $.getUrlParam("acctId");
            $.post("Kingdee.BOS.Web.HTML.Mobile.Mobile3rdPort.GetDatabase,Kingdee.BOS.Web.HTML.kdma", {
                acctid: acctId,
                lcid: lcid
            }, function (res, textStatus) {
                layer.close(index);
                if (res.success) {
                    var data = res.data || {};
                    callback({
                        dbName: data.dbName,
                        authTypes: data.authTypes || [],
                        authTypeKey: data.defaultAuthType || 0
                    });
                } else {
                    callback({
                        dbName: '',
                        authTypes: [],
                        authTypeKey: 0,
                    });
                }
            });
        }, 100)
    }

    // 获取数据中心名称 参数为acctName
    var dataCenter = $.getUrlParam('acctName') || 'not found';
    try{
        dataCenter = decodeURIComponent(window.atob(decodeURIComponent(dataCenter)));
    } catch (e) {
        dataCenter = escape(dataCenter);
    }
    $('#dataCenter').val(decodeURI(dataCenter));

    // 回调数据中心与认证集
    getDataBase(function(result) {
        // 无数据中心名称时 设置为接口返回的名称
        if (dataCenter === 'not found' && result.dbName) {
            $('#dataCenter').val(result.dbName);
        }

        // 认证方式集不足时 不显示切换登录方式
        if (result.authTypes.length <= 1) {
            $("#regswitch").hide();
        }

        var actions = [];
        var authTypeKey = +result.authTypeKey;
        window.authTypeKey = +authTypeKey;
        result.authTypes.forEach(function (item) {
            if (+item.key === +authTypeKey) {
                $("#authtype").text(item.name);
            }
            actions.push({
                name: item.name,
                value: +item.key
            });
        })

        // 初始化切换登录方式
        window.actionSheet.init({
            actions: actions,
            activeItem: +authTypeKey,
            activeAfterSelect: true,
            cancelText: $.KDUtils.language.get("0025645000008692", "取消"),
            onSelect: (value) => {
                window.authTypeKey = +value;
                result.authTypes.forEach(function (item) {
                    if (+item.key === +value) {
                        $("#authtype").text(item.name);
                    }
                })
            },
        });
    })


    // 切换登录方式
    function switchAuthType() {
        window.actionSheet.open();
    }
</script>
</html>
