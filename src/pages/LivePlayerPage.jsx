const assetPathPrefix = "https://www.figma.com/api/mcp/asset/f6b4fa39-df74-4775-908c-3a043adf1570";
const imgStreamImage = `${assetPathPrefix}/e98d0b6cf0dd3876.png`;
const imgIcon = `${assetPathPrefix}/012031bdcaa39ac1.svg`;
const imgEllipse = `${assetPathPrefix}/4166bfe6d9328fe2.svg`;
const imgIcon1 = `${assetPathPrefix}/ff100c7d051e485d.svg`;
const imgIcon2 = `${assetPathPrefix}/030e7dd0190d2091.svg`;
const imgEllipse1 = `${assetPathPrefix}/350b0b8a54dcca3d.svg`;
const imgIcon3 = `${assetPathPrefix}/efbcbbe43325c1ed.svg`;
const imgIcon4 = `${assetPathPrefix}/4016bc4aff277de9.svg`;
const imgIcon5 = `${assetPathPrefix}/0d753719c6d80b8d.svg`;

export default function LivePlayerPage() {
  return (
    <div className="bg-[#0d0f12] relative size-full" data-node-id="10:2" data-name="LivePlayerPage (直播间页)">
      <div className="absolute content-stretch flex flex-col items-start left-0 overflow-clip top-0 w-[402px]" data-node-id="10:3" data-name="LiveContent">
        <div className="bg-black h-[258px] overflow-clip relative shrink-0 w-[402px]" data-node-id="10:4" data-name="LiveVideoViewport">
          <div className="absolute h-[258px] left-0 top-0 w-[402px]" data-node-id="10:5" data-name="StreamImage">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgStreamImage} />
          </div>
          <div className="absolute h-[258px] left-0 top-0 w-[402px]" data-node-id="10:6" style={{ backgroundImage: "linear-gradient(180deg, rgba(8, 10, 13, 0.72) 0%, rgba(8, 10, 13, 0.12) 35%, rgba(8, 10, 13, 0.18) 72%, rgba(8, 10, 13, 0.85) 100%)" }} data-name="Scrim" />
          <div className="absolute content-stretch flex h-[32px] items-center justify-between left-[14px] overflow-clip top-[42px] w-[374px]" data-node-id="10:7" data-name="TopControls">
            <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="10:8" data-name="Frame">
              <div className="grid grid-cols-[_32px] grid-rows-[_32px] relative shrink-0 size-[32px]" data-node-id="10:9" data-name="Button - 返回">
                <div className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[20px]" data-node-id="10:10" data-name="Icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
                </div>
              </div>
              <div className="bg-[#ff4057] content-stretch flex gap-[5px] items-center overflow-clip pl-[8px] pr-[9px] py-[4px] relative rounded-[14px] shrink-0" data-node-id="10:13" data-name="Frame">
                <div className="relative shrink-0 size-[5px]" data-node-id="10:14" data-name="Ellipse">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse} />
                </div>
                <p className="[word-break:break-word] font-['DM_Sans:Bold'] font-bold leading-[normal] relative shrink-0 text-[10px] text-white whitespace-nowrap" data-node-id="10:15" style={{ fontVariationSettings: '"opsz" 14' }}>
                  LIVE
                </p>
              </div>
              <div className="bg-[#0c0d10a6] content-stretch flex items-center overflow-clip px-[9px] py-[4px] relative rounded-[14px] shrink-0" data-node-id="10:16" data-name="Frame">
                <p className="[word-break:break-word] font-['DM_Sans:Medium'] font-medium leading-[normal] relative shrink-0 text-[#f3f4f6] text-[10px] whitespace-nowrap" data-node-id="10:17" style={{ fontVariationSettings: '"opsz" 14' }}>
                  86.4万 在看
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="10:18" data-name="Frame">
              <div className="bg-[#0c0d10a6] border border-[#ffffff24] border-solid content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[12px] shrink-0" data-node-id="10:19" data-name="Frame">
                <p className="[word-break:break-word] font-['DM_Sans:Medium'] font-medium leading-[normal] relative shrink-0 text-[#ecfff2] text-[10px] whitespace-nowrap" data-node-id="10:20" style={{ fontVariationSettings: '"opsz" 14' }}>
                  蓝光 60帧
                </p>
              </div>
              <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[28px]" data-node-id="10:21" data-name="Frame">
                <div className="relative shrink-0 size-[18px]" data-node-id="10:22" data-name="Icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
                </div>
              </div>
              <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[28px]" data-node-id="10:27" data-name="Frame">
                <div className="relative shrink-0 size-[18px]" data-node-id="10:28" data-name="Icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute bg-[#0a0c0e80] content-stretch flex items-start left-[18px] overflow-clip px-[10px] py-[4px] rounded-[6px] top-[92px]" data-node-id="10:32" data-name="Frame">
            <p className="[word-break:break-word] font-['DM_Sans:Regular'] font-normal leading-[normal] relative shrink-0 text-[#f3f4f6] text-[11px] whitespace-nowrap" data-node-id="10:33" style={{ fontVariationSettings: '"opsz" 14' }}>
              天穹这波开团太果断了！
            </p>
          </div>
          <div className="absolute bg-[#0a2816ad] border border-[#70f59a4d] border-solid content-stretch flex items-start left-[228px] overflow-clip px-[10px] py-[4px] rounded-[6px] top-[108px]" data-node-id="10:34" data-name="Frame">
            <p className="[word-break:break-word] font-['DM_Sans:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#70f59a] text-[11px] whitespace-nowrap" data-node-id="10:35" style={{ fontVariationSettings: '"opsz" 14' }}>
              66666 全场沸腾！！
            </p>
          </div>
          <div className="absolute bg-[#0a0c0e80] content-stretch flex items-start left-[72px] overflow-clip px-[10px] py-[4px] rounded-[6px] top-[134px]" data-node-id="10:36" data-name="Frame">
            <p className="[word-break:break-word] font-['DM_Sans:Regular'] font-normal leading-[normal] relative shrink-0 text-[#f3f4f6] text-[11px] whitespace-nowrap" data-node-id="10:37" style={{ fontVariationSettings: '"opsz" 14' }}>
              SKY 冲鸭！拿赛点！
            </p>
          </div>
          <div className="absolute content-stretch flex h-[28px] items-center justify-between left-[14px] overflow-clip top-[218px] w-[374px]" data-node-id="10:38" data-name="BottomControls">
            <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="10:39" data-name="Frame">
              <div className="relative shrink-0 size-[6px]" data-node-id="10:40" data-name="Ellipse">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
              </div>
              <p className="[word-break:break-word] font-['DM_Sans:Medium'] font-medium leading-[normal] relative shrink-0 text-[#ecfff2] text-[11px] whitespace-nowrap" data-node-id="10:41" style={{ fontVariationSettings: '"opsz" 14' }}>{`实时画面 · 延时 <1s`}</p>
            </div>
            <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0" data-node-id="10:42" data-name="Frame">
              <p className="[word-break:break-word] font-['DM_Sans:Medium'] font-medium leading-[normal] relative shrink-0 text-[#70f59a] text-[11px] whitespace-nowrap" data-node-id="10:43" style={{ fontVariationSettings: '"opsz" 14' }}>
                弹幕开
              </p>
              <div className="relative shrink-0 size-[17px]" data-node-id="10:44" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
              </div>
              <div className="relative shrink-0 size-[16px]" data-node-id="10:48" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[#12151a] border-[#ffffff0f] border-b border-solid content-stretch flex items-center justify-between overflow-clip px-[18px] py-[10px] relative shrink-0 w-full" data-node-id="10:57" data-name="ScoreboardStrip">
          <p className="[word-break:break-word] font-['DM_Sans:Regular'] font-normal leading-[normal] relative shrink-0 text-[#8f969e] text-[11px] whitespace-nowrap" data-node-id="10:58" style={{ fontVariationSettings: '"opsz" 14' }}>
            2026 春季赛总决赛
          </p>
          <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="10:59" data-name="Frame">
            <p className="[word-break:break-word] font-['DM_Sans:Bold'] font-bold leading-[normal] relative shrink-0 text-[#f3f4f6] text-[12px] whitespace-nowrap" data-node-id="10:60" style={{ fontVariationSettings: '"opsz" 14' }}>
              天穹 SKY
            </p>
            <p className="[word-break:break-word] font-['DM_Sans:ExtraBold'] font-extrabold leading-[normal] relative shrink-0 text-[#70f59a] text-[14px] whitespace-nowrap" data-node-id="10:61" style={{ fontVariationSettings: '"opsz" 14' }}>
              2 : 1
            </p>
            <p className="[word-break:break-word] font-['DM_Sans:Bold'] font-bold leading-[normal] relative shrink-0 text-[#f3f4f6] text-[12px] whitespace-nowrap" data-node-id="10:62" style={{ fontVariationSettings: '"opsz" 14' }}>
              赤焰
            </p>
            <div className="bg-[#70f59a1f] content-stretch flex items-start overflow-clip px-[7px] py-[2px] relative rounded-[8px] shrink-0" data-node-id="10:63" data-name="Frame">
              <p className="[word-break:break-word] font-['DM_Sans:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#70f59a] text-[10px] whitespace-nowrap" data-node-id="10:64" style={{ fontVariationSettings: '"opsz" 14' }}>
                BO5 第4局
              </p>
            </div>
          </div>
        </div>
        <div className="border-[#ffffff0d] border-b border-solid content-stretch flex items-center justify-between overflow-clip px-[18px] py-[12px] relative shrink-0 w-full" data-node-id="10:65" data-name="ChannelBar">
          <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="10:66" data-name="Frame">
            <div className="bg-[#152c1e] border border-[#70f59a66] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[18px] shrink-0 size-[36px]" data-node-id="10:67" data-name="Frame">
              <p className="[word-break:break-word] font-['DM_Sans:Bold'] font-bold leading-[normal] relative shrink-0 text-[#70f59a] text-[14px] whitespace-nowrap" data-node-id="10:68" style={{ fontVariationSettings: '"opsz" 14' }}>
                N
              </p>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start leading-[normal] overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="10:69" data-name="Frame">
              <p className="font-['DM_Sans:Bold'] font-bold relative shrink-0 text-[#f3f4f6] text-[14px]" data-node-id="10:70" style={{ fontVariationSettings: '"opsz" 14' }}>
                NOVA 官方直播间
              </p>
              <p className="font-['DM_Sans:Regular'] font-normal relative shrink-0 text-[#8f969e] text-[11px]" data-node-id="10:71" style={{ fontVariationSettings: '"opsz" 14' }}>
                官方赛事 · 328万粉丝
              </p>
            </div>
          </div>
          <div className="bg-[#70f59a] content-stretch flex items-start overflow-clip px-[14px] py-[7px] relative rounded-[16px] shrink-0" data-node-id="10:72" data-name="Frame">
            <p className="[word-break:break-word] font-['DM_Sans:Bold'] font-bold leading-[normal] relative shrink-0 text-[#08120b] text-[12px] whitespace-nowrap" data-node-id="10:73" style={{ fontVariationSettings: '"opsz" 14' }}>
              + 关注
            </p>
          </div>
        </div>
        <div className="border-[#ffffff0d] border-b border-solid content-stretch flex gap-[24px] items-center overflow-clip px-[18px] relative shrink-0 w-full" data-node-id="10:74" data-name="RoomTabs">
          <div className="content-stretch flex flex-col gap-[8px] items-center overflow-clip pt-[10px] relative shrink-0" data-node-id="10:75" data-name="Frame">
            <p className="[word-break:break-word] font-['DM_Sans:Bold'] font-bold leading-[normal] relative shrink-0 text-[#f3f4f6] text-[13px] whitespace-nowrap" data-node-id="10:76" style={{ fontVariationSettings: '"opsz" 14' }}>
              聊天互动
            </p>
            <div className="bg-[#70f59a] h-[2px] relative rounded-[1px] shrink-0 w-[40px]" data-node-id="10:77" data-name="Rectangle" />
          </div>
          <div className="content-stretch flex flex-col items-center overflow-clip py-[10px] relative shrink-0" data-node-id="10:78" data-name="Frame">
            <p className="[word-break:break-word] font-['DM_Sans:Medium'] font-medium leading-[normal] relative shrink-0 text-[#646a73] text-[13px] whitespace-nowrap" data-node-id="10:79" style={{ fontVariationSettings: '"opsz" 14' }}>
              赛事数据
            </p>
          </div>
          <div className="content-stretch flex flex-col items-center overflow-clip py-[10px] relative shrink-0" data-node-id="10:80" data-name="Frame">
            <p className="[word-break:break-word] font-['DM_Sans:Medium'] font-medium leading-[normal] relative shrink-0 text-[#646a73] text-[13px] whitespace-nowrap" data-node-id="10:81" style={{ fontVariationSettings: '"opsz" 14' }}>
              赛况预测
            </p>
          </div>
          <div className="content-stretch flex flex-col items-center overflow-clip py-[10px] relative shrink-0" data-node-id="10:82" data-name="Frame">
            <p className="[word-break:break-word] font-['DM_Sans:Medium'] font-medium leading-[normal] relative shrink-0 text-[#646a73] text-[13px] whitespace-nowrap" data-node-id="10:83" style={{ fontVariationSettings: '"opsz" 14' }}>
              贡献榜
            </p>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip pb-[14px] pt-[12px] px-[18px] relative shrink-0 w-full" data-node-id="10:84" data-name="ChatFeed">
          <div className="bg-[#70f59a14] border border-[#70f59a38] border-solid content-stretch flex items-center overflow-clip px-[11px] py-[8px] relative rounded-[10px] shrink-0 w-full" data-node-id="10:85" data-name="PinnedNotice">
            <p className="[word-break:break-word] font-['DM_Sans:Medium'] font-medium h-[16px] leading-[normal] relative shrink-0 text-[#ecfff2] text-[11px] w-[344px]" data-node-id="10:86" style={{ fontVariationSettings: '"opsz" 14' }}>
              主播福利：发送弹幕【冠军之夜】抽取总决赛限定外设
            </p>
          </div>
          <div className="content-stretch flex gap-[8px] items-start overflow-clip py-[4px] relative shrink-0 w-full" data-node-id="10:87" data-name="ChatMsg-解说小雨">
            <div className="bg-[#70f59a24] content-stretch flex items-start overflow-clip px-[6px] py-[2px] relative rounded-[5px] shrink-0" data-node-id="10:88" data-name="Frame">
              <p className="[word-break:break-word] font-['DM_Sans:Bold'] font-bold leading-[normal] relative shrink-0 text-[#70f59a] text-[9px] whitespace-nowrap" data-node-id="10:89" style={{ fontVariationSettings: '"opsz" 14' }}>
                房管
              </p>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['DM_Sans:Regular'] font-normal h-[18px] leading-[normal] min-w-px relative text-[#e5e7eb] text-[12px]" data-node-id="10:90" style={{ fontVariationSettings: '"opsz" 14' }}>
              解说小雨: 欢迎来到春季赛总决赛第4局，目前天穹领先！
            </p>
          </div>
          <div className="content-stretch flex gap-[8px] items-start overflow-clip py-[4px] relative shrink-0 w-full" data-node-id="10:91" data-name="ChatMsg-峡谷老司机">
            <div className="bg-[#fbbf2424] content-stretch flex items-start overflow-clip px-[6px] py-[2px] relative rounded-[5px] shrink-0" data-node-id="10:92" data-name="Frame">
              <p className="[word-break:break-word] font-['DM_Sans:Bold'] font-bold leading-[normal] relative shrink-0 text-[#fbbf24] text-[9px] whitespace-nowrap" data-node-id="10:93" style={{ fontVariationSettings: '"opsz" 14' }}>
                VIP
              </p>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['DM_Sans:Regular'] font-normal h-[18px] leading-[normal] min-w-px relative text-[#e5e7eb] text-[12px]" data-node-id="10:94" style={{ fontVariationSettings: '"opsz" 14' }}>
              峡谷老司机: 天穹这手反打直接把经济追平了！
            </p>
          </div>
          <div className="content-stretch flex gap-[8px] items-start overflow-clip py-[4px] relative shrink-0 w-full" data-node-id="10:95" data-name="ChatMsg-阿泽今天上分">
            <div className="bg-[#60a5fa24] content-stretch flex items-start overflow-clip px-[6px] py-[2px] relative rounded-[5px] shrink-0" data-node-id="10:96" data-name="Frame">
              <p className="[word-break:break-word] font-['DM_Sans:Bold'] font-bold leading-[normal] relative shrink-0 text-[#60a5fa] text-[9px] whitespace-nowrap" data-node-id="10:97" style={{ fontVariationSettings: '"opsz" 14' }}>
                粉丝12
              </p>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['DM_Sans:Regular'] font-normal h-[18px] leading-[normal] min-w-px relative text-[#e5e7eb] text-[12px]" data-node-id="10:98" style={{ fontVariationSettings: '"opsz" 14' }}>
              阿泽今天上分: 赤焰下路双人组这波压力好大啊
            </p>
          </div>
          <div className="content-stretch flex gap-[8px] items-start overflow-clip py-[4px] relative shrink-0 w-full" data-node-id="10:99" data-name="ChatMsg-机甲狂热者">
            <div className="bg-[#a78bfa24] content-stretch flex items-start overflow-clip px-[6px] py-[2px] relative rounded-[5px] shrink-0" data-node-id="10:100" data-name="Frame">
              <p className="[word-break:break-word] font-['DM_Sans:Bold'] font-bold leading-[normal] relative shrink-0 text-[#a78bfa] text-[9px] whitespace-nowrap" data-node-id="10:101" style={{ fontVariationSettings: '"opsz" 14' }}>
                铁粉
              </p>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['DM_Sans:Regular'] font-normal h-[18px] leading-[normal] min-w-px relative text-[#e5e7eb] text-[12px]" data-node-id="10:102" style={{ fontVariationSettings: '"opsz" 14' }}>
              机甲狂热者: 这波大龙团谁赢谁拿赛点，太刺激了
            </p>
          </div>
          <div className="content-stretch flex gap-[8px] items-start overflow-clip py-[4px] relative shrink-0 w-full" data-node-id="10:103" data-name="ChatMsg-曜光电竞">
            <div className="bg-[#ff526924] content-stretch flex items-start overflow-clip px-[6px] py-[2px] relative rounded-[5px] shrink-0" data-node-id="10:104" data-name="Frame">
              <p className="[word-break:break-word] font-['DM_Sans:Bold'] font-bold leading-[normal] relative shrink-0 text-[#ff5269] text-[9px] whitespace-nowrap" data-node-id="10:105" style={{ fontVariationSettings: '"opsz" 14' }}>
                主播
              </p>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['DM_Sans:Regular'] font-normal h-[18px] leading-[normal] min-w-px relative text-[#e5e7eb] text-[12px]" data-node-id="10:106" style={{ fontVariationSettings: '"opsz" 14' }}>
              曜光电竞: 大家注意看打野的绕后视野，马上要开团了
            </p>
          </div>
          <div className="content-stretch flex gap-[8px] items-start overflow-clip py-[4px] relative shrink-0 w-full" data-node-id="10:107" data-name="ChatMsg-星云玩家">
            <div className="bg-[#fbbf2424] content-stretch flex items-start overflow-clip px-[6px] py-[2px] relative rounded-[5px] shrink-0" data-node-id="10:108" data-name="Frame">
              <p className="[word-break:break-word] font-['DM_Sans:Bold'] font-bold leading-[normal] relative shrink-0 text-[#fbbf24] text-[9px] whitespace-nowrap" data-node-id="10:109" style={{ fontVariationSettings: '"opsz" 14' }}>
                VIP
              </p>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['DM_Sans:Regular'] font-normal h-[18px] leading-[normal] min-w-px relative text-[#e5e7eb] text-[12px]" data-node-id="10:110" style={{ fontVariationSettings: '"opsz" 14' }}>
              星云玩家: 66666 这走位拉扯太丝滑了！！
            </p>
          </div>
          <div className="content-stretch flex gap-[8px] items-start overflow-clip py-[4px] relative shrink-0 w-full" data-node-id="12:10" data-name="ChatMsg-NOVA小助手">
            <div className="bg-[#70f59a24] content-stretch flex items-start overflow-clip px-[6px] py-[2px] relative rounded-[5px] shrink-0" data-node-id="12:11" data-name="Frame">
              <p className="[word-break:break-word] font-['DM_Sans:Bold'] font-bold leading-[normal] relative shrink-0 text-[#70f59a] text-[9px] whitespace-nowrap" data-node-id="12:12" style={{ fontVariationSettings: '"opsz" 14' }}>
                房管
              </p>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['DM_Sans:Regular'] font-normal h-[18px] leading-[normal] min-w-px relative text-[#e5e7eb] text-[12px]" data-node-id="12:13" style={{ fontVariationSettings: '"opsz" 14' }}>
              NOVA小助手: 赛后将第一时间上线完整回放与高光切片！
            </p>
          </div>
          <div className="content-stretch flex gap-[8px] items-start overflow-clip py-[4px] relative shrink-0 w-full" data-node-id="12:14" data-name="ChatMsg-机甲迷弟">
            <div className="bg-[#60a5fa24] content-stretch flex items-start overflow-clip px-[6px] py-[2px] relative rounded-[5px] shrink-0" data-node-id="12:15" data-name="Frame">
              <p className="[word-break:break-word] font-['DM_Sans:Bold'] font-bold leading-[normal] relative shrink-0 text-[#60a5fa] text-[9px] whitespace-nowrap" data-node-id="12:16" style={{ fontVariationSettings: '"opsz" 14' }}>
                粉丝8
              </p>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['DM_Sans:Regular'] font-normal h-[18px] leading-[normal] min-w-px relative text-[#e5e7eb] text-[12px]" data-node-id="12:17" style={{ fontVariationSettings: '"opsz" 14' }}>
              机甲迷弟: 天穹中路这波闪现开大太秀了吧！
            </p>
          </div>
          <div className="content-stretch flex gap-[8px] items-start overflow-clip py-[4px] relative shrink-0 w-full" data-node-id="12:18" data-name="ChatMsg-云端建筑师">
            <div className="bg-[#a78bfa24] content-stretch flex items-start overflow-clip px-[6px] py-[2px] relative rounded-[5px] shrink-0" data-node-id="12:19" data-name="Frame">
              <p className="[word-break:break-word] font-['DM_Sans:Bold'] font-bold leading-[normal] relative shrink-0 text-[#a78bfa] text-[9px] whitespace-nowrap" data-node-id="12:20" style={{ fontVariationSettings: '"opsz" 14' }}>
                铁粉
              </p>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['DM_Sans:Regular'] font-normal h-[18px] leading-[normal] min-w-px relative text-[#e5e7eb] text-[12px]" data-node-id="12:21" style={{ fontVariationSettings: '"opsz" 14' }}>
              云端建筑师: 冲冲冲！！拿下第四局直接捧杯🏆
            </p>
          </div>
        </div>
      </div>
      <div className="absolute bg-[#0d0f12f5] border-[#ffffff0f] border-solid border-t content-stretch flex gap-[10px] h-[64px] items-center left-0 overflow-clip pb-[14px] pt-[12px] px-[16px] top-[810px] w-[402px]" data-node-id="10:111" data-name="ChatInputBar">
        <div className="[word-break:break-word] bg-[#181b20] border border-[#ffffff0f] border-solid content-stretch flex flex-[1_0_0] font-['DM_Sans:Regular'] font-normal items-center justify-between leading-[normal] min-w-px overflow-clip px-[14px] py-[9px] relative rounded-[19px] whitespace-nowrap" data-node-id="10:112" data-name="DanmakuInput">
          <p className="relative shrink-0 text-[#646a73] text-[12px]" data-node-id="10:113" style={{ fontVariationSettings: '"opsz" 14' }}>
            发一条弹幕参与互动...
          </p>
          <p className="relative shrink-0 text-[#8f969e] text-[13px]" data-node-id="10:114" style={{ fontVariationSettings: '"opsz" 14' }}>
            😊
          </p>
        </div>
        <div className="bg-[#70f59a1f] border border-[#70f59a47] border-solid content-stretch flex gap-[5px] items-center overflow-clip px-[12px] py-[8px] relative rounded-[18px] shrink-0" data-node-id="10:115" data-name="LikeButton">
          <div className="relative shrink-0 size-[15px]" data-node-id="10:116" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
          </div>
          <p className="[word-break:break-word] font-['DM_Sans:Bold'] font-bold leading-[normal] relative shrink-0 text-[#70f59a] text-[11px] whitespace-nowrap" data-node-id="10:118" style={{ fontVariationSettings: '"opsz" 14' }}>
            2.8万
          </p>
        </div>
      </div>
    </div>
  );
}
SUPER CRITICAL: The generated React+Tailwind code MUST be converted to match the target project's technology stack and styling system.
1. Analyze the target codebase to identify: technology stack, styling approach, component patterns, and design tokens
2. Convert React syntax to the target framework/library
3. Transform all Tailwind classes to the target styling system while preserving exact visual design
4. Follow the project's existing patterns and conventions
DO NOT install any Tailwind as a dependency unless the user instructs you to do so.

Node ids have been added to the code as data attributes, e.g. `data-node-id="1:2"`.
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.