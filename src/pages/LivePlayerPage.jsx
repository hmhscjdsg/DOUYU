import React from 'react';
const assetPathPrefix = "https://www.figma.com/api/mcp/asset/902f2c84-9e16-4bec-ab5a-0e78f0aa1ceb";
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
    <div className="bg-[#0d0f12] relative size-full" data-node-id="2:957" data-name="LivePlayerPage (直播间页)">
      <div className="absolute content-stretch flex flex-col items-start left-0 overflow-clip top-0 w-[402px]" data-node-id="2:958" data-name="LiveContent">
        <div className="bg-black h-[258px] overflow-clip relative shrink-0 w-[402px]" data-node-id="2:959" data-name="LiveVideoViewport">
          <div className="absolute h-[258px] left-0 top-0 w-[402px]" data-node-id="2:960" data-name="StreamImage">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgStreamImage} />
          </div>
          <div className="absolute h-[258px] left-0 top-0 w-[402px]" data-node-id="2:961" style={{ backgroundImage: "linear-gradient(180deg, rgba(8, 10, 13, 0.72) 0%, rgba(8, 10, 13, 0.12) 35%, rgba(8, 10, 13, 0.18) 72%, rgba(8, 10, 13, 0.85) 100%)" }} data-name="Scrim" />
          <div className="absolute content-stretch flex h-[32px] items-center justify-between left-[14px] overflow-clip top-[42px] w-[374px]" data-node-id="2:962" data-name="TopControls">
            <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="2:963" data-name="Frame">
              <div className="grid grid-cols-[_32px] grid-rows-[_32px] relative shrink-0 size-[32px]" data-node-id="2:964" data-name="Button - 返回">
                <div className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[20px]" data-node-id="2:965" data-name="Icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
                </div>
              </div>
              <div className="bg-[#ff4057] content-stretch flex gap-[5px] items-center overflow-clip pl-[8px] pr-[9px] py-[4px] relative rounded-[14px] shrink-0" data-node-id="2:968" data-name="Frame">
                <div className="relative shrink-0 size-[5px]" data-node-id="2:969" data-name="Ellipse">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse} />
                </div>
                <p className="[word-break:break-word] font-['DM_Sans:Bold'] font-bold leading-[normal] relative shrink-0 text-[10px] text-white whitespace-nowrap" data-node-id="2:970" style={{ fontVariationSettings: '"opsz" 14' }}>
                  LIVE
                </p>
              </div>
              <div className="bg-[#0c0d10a6] content-stretch flex items-center overflow-clip px-[9px] py-[4px] relative rounded-[14px] shrink-0" data-node-id="2:971" data-name="Frame">
                <p className="[word-break:break-word] font-['DM_Sans:Medium'] font-medium leading-[normal] relative shrink-0 text-[#f3f4f6] text-[10px] whitespace-nowrap" data-node-id="2:972" style={{ fontVariationSettings: '"opsz" 14' }}>
                  86.4万 在看
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="2:973" data-name="Frame">
              <div className="bg-[#0c0d10a6] border border-[#ffffff24] border-solid content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[12px] shrink-0" data-node-id="2:974" data-name="Frame">
                <p className="[word-break:break-word] font-['DM_Sans:Medium'] font-medium leading-[normal] relative shrink-0 text-[#ecfff2] text-[10px] whitespace-nowrap" data-node-id="2:975" style={{ fontVariationSettings: '"opsz" 14' }}>
                  蓝光 60帧
                </p>
              </div>
              <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[28px]" data-node-id="2:976" data-name="Frame">
                <div className="relative shrink-0 size-[18px]" data-node-id="2:977" data-name="Icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
                </div>
              </div>
              <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[28px]" data-node-id="2:982" data-name="Frame">
                <div className="relative shrink-0 size-[18px]" data-node-id="2:983" data-name="Icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute bg-[#0a0c0e80] content-stretch flex items-start left-[18px] overflow-clip px-[10px] py-[4px] rounded-[6px] top-[92px]" data-node-id="2:987" data-name="Frame">
            <p className="[word-break:break-word] font-['DM_Sans:Regular'] font-normal leading-[normal] relative shrink-0 text-[#f3f4f6] text-[11px] whitespace-nowrap" data-node-id="2:988" style={{ fontVariationSettings: '"opsz" 14' }}>
              天穹这波开团太果断了！
            </p>
          </div>
          <div className="absolute bg-[#0a2816ad] border border-[#70f59a4d] border-solid content-stretch flex items-start left-[228px] overflow-clip px-[10px] py-[4px] rounded-[6px] top-[108px]" data-node-id="2:989" data-name="Frame">
            <p className="[word-break:break-word] font-['DM_Sans:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#70f59a] text-[11px] whitespace-nowrap" data-node-id="2:990" style={{ fontVariationSettings: '"opsz" 14' }}>
              66666 全场沸腾！！
            </p>
          </div>
          <div className="absolute bg-[#0a0c0e80] content-stretch flex items-start left-[72px] overflow-clip px-[10px] py-[4px] rounded-[6px] top-[134px]" data-node-id="2:991" data-name="Frame">
            <p className="[word-break:break-word] font-['DM_Sans:Regular'] font-normal leading-[normal] relative shrink-0 text-[#f3f4f6] text-[11px] whitespace-nowrap" data-node-id="2:992" style={{ fontVariationSettings: '"opsz" 14' }}>
              SKY 冲鸭！拿赛点！
            </p>
          </div>
          <div className="absolute content-stretch flex h-[28px] items-center justify-between left-[14px] overflow-clip top-[218px] w-[374px]" data-node-id="2:993" data-name="BottomControls">
            <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="2:994" data-name="Frame">
              <div className="relative shrink-0 size-[6px]" data-node-id="2:995" data-name="Ellipse">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
              </div>
              <p className="[word-break:break-word] font-['DM_Sans:Medium'] font-medium leading-[normal] relative shrink-0 text-[#ecfff2] text-[11px] whitespace-nowrap" data-node-id="2:996" style={{ fontVariationSettings: '"opsz" 14' }}>{`实时画面 · 延时 <1s`}</p>
            </div>
            <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0" data-node-id="2:997" data-name="Frame">
              <p className="[word-break:break-word] font-['DM_Sans:Medium'] font-medium leading-[normal] relative shrink-0 text-[#70f59a] text-[11px] whitespace-nowrap" data-node-id="2:998" style={{ fontVariationSettings: '"opsz" 14' }}>
                弹幕开
              </p>
              <div className="relative shrink-0 size-[17px]" data-node-id="2:999" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
              </div>
              <div className="relative shrink-0 size-[16px]" data-node-id="2:1003" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[#12151a] border-[#ffffff0f] border-b border-solid content-stretch flex items-center justify-between overflow-clip px-[18px] py-[10px] relative shrink-0 w-full" data-node-id="2:1012" data-name="ScoreboardStrip">
          <p className="[word-break:break-word] font-['DM_Sans:Regular'] font-normal leading-[normal] relative shrink-0 text-[#8f969e] text-[11px] whitespace-nowrap" data-node-id="2:1013" style={{ fontVariationSettings: '"opsz" 14' }}>
            2026 春季赛总决赛
          </p>
          <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="2:1014" data-name="Frame">
            <p className="[word-break:break-word] font-['DM_Sans:Bold'] font-bold leading-[normal] relative shrink-0 text-[#f3f4f6] text-[12px] whitespace-nowrap" data-node-id="2:1015" style={{ fontVariationSettings: '"opsz" 14' }}>
              天穹 SKY
            </p>
            <p className="[word-break:break-word] font-['DM_Sans:ExtraBold'] font-extrabold leading-[normal] relative shrink-0 text-[#70f59a] text-[14px] whitespace-nowrap" data-node-id="2:1016" style={{ fontVariationSettings: '"opsz" 14' }}>
              2 : 1
            </p>
            <p className="[word-break:break-word] font-['DM_Sans:Bold'] font-bold leading-[normal] relative shrink-0 text-[#f3f4f6] text-[12px] whitespace-nowrap" data-node-id="2:1017" style={{ fontVariationSettings: '"opsz" 14' }}>
              赤焰
            </p>
            <div className="bg-[#70f59a1f] content-stretch flex items-start overflow-clip px-[7px] py-[2px] relative rounded-[8px] shrink-0" data-node-id="2:1018" data-name="Frame">
              <p className="[word-break:break-word] font-['DM_Sans:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#70f59a] text-[10px] whitespace-nowrap" data-node-id="2:1019" style={{ fontVariationSettings: '"opsz" 14' }}>
                BO5 第4局
              </p>
            </div>
          </div>
        </div>
        <div className="border-[#ffffff0d] border-b border-solid content-stretch flex items-center justify-between overflow-clip px-[18px] py-[12px] relative shrink-0 w-full" data-node-id="2:1020" data-name="ChannelBar">
          <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="2:1021" data-name="Frame">
            <div className="bg-[#152c1e] border border-[#70f59a66] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[18px] shrink-0 size-[36px]" data-node-id="2:1022" data-name="Frame">
              <p className="[word-break:break-word] font-['DM_Sans:Bold'] font-bold leading-[normal] relative shrink-0 text-[#70f59a] text-[14px] whitespace-nowrap" data-node-id="2:1023" style={{ fontVariationSettings: '"opsz" 14' }}>
                N
              </p>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start leading-[normal] overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="2:1024" data-name="Frame">
              <p className="font-['DM_Sans:Bold'] font-bold relative shrink-0 text-[#f3f4f6] text-[14px]" data-node-id="2:1025" style={{ fontVariationSettings: '"opsz" 14' }}>
                NOVA 官方直播间
              </p>
              <p className="font-['DM_Sans:Regular'] font-normal relative shrink-0 text-[#8f969e] text-[11px]" data-node-id="2:1026" style={{ fontVariationSettings: '"opsz" 14' }}>
                官方赛事 · 328万粉丝
              </p>
            </div>
          </div>
          <div className="bg-[#70f59a] content-stretch flex items-start overflow-clip px-[14px] py-[7px] relative rounded-[16px] shrink-0" data-node-id="2:1027" data-name="Frame">
            <p className="[word-break:break-word] font-['DM_Sans:Bold'] font-bold leading-[normal] relative shrink-0 text-[#08120b] text-[12px] whitespace-nowrap" data-node-id="2:1028" style={{ fontVariationSettings: '"opsz" 14' }}>
              + 关注
            </p>
          </div>
        </div>
        <div className="border-[#ffffff0d] border-b border-solid content-stretch flex gap-[24px] items-center overflow-clip px-[18px] relative shrink-0 w-full" data-node-id="2:1029" data-name="RoomTabs">
          <div className="content-stretch flex flex-col gap-[8px] items-center overflow-clip pt-[10px] relative shrink-0" data-node-id="2:1030" data-name="Frame">
            <p className="[word-break:break-word] font-['DM_Sans:Bold'] font-bold leading-[normal] relative shrink-0 text-[#f3f4f6] text-[13px] whitespace-nowrap" data-node-id="2:1031" style={{ fontVariationSettings: '"opsz" 14' }}>
              聊天互动
            </p>
            <div className="bg-[#70f59a] h-[2px] relative rounded-[1px] shrink-0 w-[40px]" data-node-id="2:1032" data-name="Rectangle" />
          </div>
          <div className="content-stretch flex flex-col items-center overflow-clip py-[10px] relative shrink-0" data-node-id="2:1033" data-name="Frame">
            <p className="[word-break:break-word] font-['DM_Sans:Medium'] font-medium leading-[normal] relative shrink-0 text-[#646a73] text-[13px] whitespace-nowrap" data-node-id="2:1034" style={{ fontVariationSettings: '"opsz" 14' }}>
              赛事数据
            </p>
          </div>
          <div className="content-stretch flex flex-col items-center overflow-clip py-[10px] relative shrink-0" data-node-id="2:1035" data-name="Frame">
            <p className="[word-break:break-word] font-['DM_Sans:Medium'] font-medium leading-[normal] relative shrink-0 text-[#646a73] text-[13px] whitespace-nowrap" data-node-id="2:1036" style={{ fontVariationSettings: '"opsz" 14' }}>
              赛况预测
            </p>
          </div>
          <div className="content-stretch flex flex-col items-center overflow-clip py-[10px] relative shrink-0" data-node-id="2:1037" data-name="Frame">
            <p className="[word-break:break-word] font-['DM_Sans:Medium'] font-medium leading-[normal] relative shrink-0 text-[#646a73] text-[13px] whitespace-nowrap" data-node-id="2:1038" style={{ fontVariationSettings: '"opsz" 14' }}>
              贡献榜
            </p>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip pb-[14px] pt-[12px] px-[18px] relative shrink-0 w-full" data-node-id="2:1039" data-name="ChatFeed">
          <div className="bg-[#70f59a14] border border-[#70f59a38] border-solid content-stretch flex items-center overflow-clip px-[11px] py-[8px] relative rounded-[10px] shrink-0 w-full" data-node-id="2:1040" data-name="PinnedNotice">
            <p className="[word-break:break-word] font-['DM_Sans:Medium'] font-medium h-[16px] leading-[normal] relative shrink-0 text-[#ecfff2] text-[11px] w-[344px]" data-node-id="2:1041" style={{ fontVariationSettings: '"opsz" 14' }}>
              主播福利：发送弹幕【冠军之夜】抽取总决赛限定外设
            </p>
          </div>
          <div className="content-stretch flex gap-[8px] items-start overflow-clip py-[4px] relative shrink-0 w-full" data-node-id="2:1042" data-name="ChatMsg-解说小雨">
            <div className="bg-[#70f59a24] content-stretch flex items-start overflow-clip px-[6px] py-[2px] relative rounded-[5px] shrink-0" data-node-id="2:1043" data-name="Frame">
              <p className="[word-break:break-word] font-['DM_Sans:Bold'] font-bold leading-[normal] relative shrink-0 text-[#70f59a] text-[9px] whitespace-nowrap" data-node-id="2:1044" style={{ fontVariationSettings: '"opsz" 14' }}>
                房管
              </p>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['DM_Sans:Regular'] font-normal h-[18px] leading-[normal] min-w-px relative text-[#e5e7eb] text-[12px]" data-node-id="2:1045" style={{ fontVariationSettings: '"opsz" 14' }}>
              解说小雨: 欢迎来到春季赛总决赛第4局，目前天穹领先！
            </p>
          </div>
          <div className="content-stretch flex gap-[8px] items-start overflow-clip py-[4px] relative shrink-0 w-full" data-node-id="2:1046" data-name="ChatMsg-峡谷老司机">
            <div className="bg-[#fbbf2424] content-stretch flex items-start overflow-clip px-[6px] py-[2px] relative rounded-[5px] shrink-0" data-node-id="2:1047" data-name="Frame">
              <p className="[word-break:break-word] font-['DM_Sans:Bold'] font-bold leading-[normal] relative shrink-0 text-[#fbbf24] text-[9px] whitespace-nowrap" data-node-id="2:1048" style={{ fontVariationSettings: '"opsz" 14' }}>
                VIP
              </p>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['DM_Sans:Regular'] font-normal h-[18px] leading-[normal] min-w-px relative text-[#e5e7eb] text-[12px]" data-node-id="2:1049" style={{ fontVariationSettings: '"opsz" 14' }}>
              峡谷老司机: 天穹这手反打直接把经济追平了！
            </p>
          </div>
          <div className="content-stretch flex gap-[8px] items-start overflow-clip py-[4px] relative shrink-0 w-full" data-node-id="2:1050" data-name="ChatMsg-阿泽今天上分">
            <div className="bg-[#60a5fa24] content-stretch flex items-start overflow-clip px-[6px] py-[2px] relative rounded-[5px] shrink-0" data-node-id="2:1051" data-name="Frame">
              <p className="[word-break:break-word] font-['DM_Sans:Bold'] font-bold leading-[normal] relative shrink-0 text-[#60a5fa] text-[9px] whitespace-nowrap" data-node-id="2:1052" style={{ fontVariationSettings: '"opsz" 14' }}>
                粉丝12
              </p>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['DM_Sans:Regular'] font-normal h-[18px] leading-[normal] min-w-px relative text-[#e5e7eb] text-[12px]" data-node-id="2:1053" style={{ fontVariationSettings: '"opsz" 14' }}>
              阿泽今天上分: 赤焰下路双人组这波压力好大啊
            </p>
          </div>
          <div className="content-stretch flex gap-[8px] items-start overflow-clip py-[4px] relative shrink-0 w-full" data-node-id="2:1054" data-name="ChatMsg-机甲狂热者">
            <div className="bg-[#a78bfa24] content-stretch flex items-start overflow-clip px-[6px] py-[2px] relative rounded-[5px] shrink-0" data-node-id="2:1055" data-name="Frame">
              <p className="[word-break:break-word] font-['DM_Sans:Bold'] font-bold leading-[normal] relative shrink-0 text-[#a78bfa] text-[9px] whitespace-nowrap" data-node-id="2:1056" style={{ fontVariationSettings: '"opsz" 14' }}>
                铁粉
              </p>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['DM_Sans:Regular'] font-normal h-[18px] leading-[normal] min-w-px relative text-[#e5e7eb] text-[12px]" data-node-id="2:1057" style={{ fontVariationSettings: '"opsz" 14' }}>
              机甲狂热者: 这波大龙团谁赢谁拿赛点，太刺激了
            </p>
          </div>
          <div className="content-stretch flex gap-[8px] items-start overflow-clip py-[4px] relative shrink-0 w-full" data-node-id="2:1058" data-name="ChatMsg-曜光电竞">
            <div className="bg-[#ff526924] content-stretch flex items-start overflow-clip px-[6px] py-[2px] relative rounded-[5px] shrink-0" data-node-id="2:1059" data-name="Frame">
              <p className="[word-break:break-word] font-['DM_Sans:Bold'] font-bold leading-[normal] relative shrink-0 text-[#ff5269] text-[9px] whitespace-nowrap" data-node-id="2:1060" style={{ fontVariationSettings: '"opsz" 14' }}>
                主播
              </p>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['DM_Sans:Regular'] font-normal h-[18px] leading-[normal] min-w-px relative text-[#e5e7eb] text-[12px]" data-node-id="2:1061" style={{ fontVariationSettings: '"opsz" 14' }}>
              曜光电竞: 大家注意看打野的绕后视野，马上要开团了
            </p>
          </div>
          <div className="content-stretch flex gap-[8px] items-start overflow-clip py-[4px] relative shrink-0 w-full" data-node-id="2:1062" data-name="ChatMsg-星云玩家">
            <div className="bg-[#fbbf2424] content-stretch flex items-start overflow-clip px-[6px] py-[2px] relative rounded-[5px] shrink-0" data-node-id="2:1063" data-name="Frame">
              <p className="[word-break:break-word] font-['DM_Sans:Bold'] font-bold leading-[normal] relative shrink-0 text-[#fbbf24] text-[9px] whitespace-nowrap" data-node-id="2:1064" style={{ fontVariationSettings: '"opsz" 14' }}>
                VIP
              </p>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['DM_Sans:Regular'] font-normal h-[18px] leading-[normal] min-w-px relative text-[#e5e7eb] text-[12px]" data-node-id="2:1065" style={{ fontVariationSettings: '"opsz" 14' }}>
              星云玩家: 66666 这走位拉扯太丝滑了！！
            </p>
          </div>
          <div className="content-stretch flex gap-[8px] items-start overflow-clip py-[4px] relative shrink-0 w-full" data-node-id="2:1066" data-name="ChatMsg-NOVA小助手">
            <div className="bg-[#70f59a24] content-stretch flex items-start overflow-clip px-[6px] py-[2px] relative rounded-[5px] shrink-0" data-node-id="2:1067" data-name="Frame">
              <p className="[word-break:break-word] font-['DM_Sans:Bold'] font-bold leading-[normal] relative shrink-0 text-[#70f59a] text-[9px] whitespace-nowrap" data-node-id="2:1068" style={{ fontVariationSettings: '"opsz" 14' }}>
                房管
              </p>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['DM_Sans:Regular'] font-normal h-[18px] leading-[normal] min-w-px relative text-[#e5e7eb] text-[12px]" data-node-id="2:1069" style={{ fontVariationSettings: '"opsz" 14' }}>
              NOVA小助手: 赛后将第一时间上线完整回放与高光切片！
            </p>
          </div>
          <div className="content-stretch flex gap-[8px] items-start overflow-clip py-[4px] relative shrink-0 w-full" data-node-id="2:1070" data-name="ChatMsg-机甲迷弟">
            <div className="bg-[#60a5fa24] content-stretch flex items-start overflow-clip px-[6px] py-[2px] relative rounded-[5px] shrink-0" data-node-id="2:1071" data-name="Frame">
              <p className="[word-break:break-word] font-['DM_Sans:Bold'] font-bold leading-[normal] relative shrink-0 text-[#60a5fa] text-[9px] whitespace-nowrap" data-node-id="2:1072" style={{ fontVariationSettings: '"opsz" 14' }}>
                粉丝8
              </p>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['DM_Sans:Regular'] font-normal h-[18px] leading-[normal] min-w-px relative text-[#e5e7eb] text-[12px]" data-node-id="2:1073" style={{ fontVariationSettings: '"opsz" 14' }}>
              机甲迷弟: 天穹中路这波闪现开大太秀了吧！
            </p>
          </div>
          <div className="content-stretch flex gap-[8px] items-start overflow-clip py-[4px] relative shrink-0 w-full" data-node-id="2:1074" data-name="ChatMsg-云端建筑师">
            <div className="bg-[#a78bfa24] content-stretch flex items-start overflow-clip px-[6px] py-[2px] relative rounded-[5px] shrink-0" data-node-id="2:1075" data-name="Frame">
              <p className="[word-break:break-word] font-['DM_Sans:Bold'] font-bold leading-[normal] relative shrink-0 text-[#a78bfa] text-[9px] whitespace-nowrap" data-node-id="2:1076" style={{ fontVariationSettings: '"opsz" 14' }}>
                铁粉
              </p>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['DM_Sans:Regular'] font-normal h-[18px] leading-[normal] min-w-px relative text-[#e5e7eb] text-[12px]" data-node-id="2:1077" style={{ fontVariationSettings: '"opsz" 14' }}>
              云端建筑师: 冲冲冲！！拿下第四局直接捧杯🏆
            </p>
          </div>
        </div>
      </div>
      <div className="absolute bg-[#0d0f12f5] border-[#ffffff0f] border-solid border-t content-stretch flex gap-[10px] h-[64px] items-center left-0 overflow-clip pb-[14px] pt-[12px] px-[16px] top-[810px] w-[402px]" data-node-id="2:1078" data-name="ChatInputBar">
        <div className="[word-break:break-word] bg-[#181b20] border border-[#ffffff0f] border-solid content-stretch flex flex-[1_0_0] font-['DM_Sans:Regular'] font-normal items-center justify-between leading-[normal] min-w-px overflow-clip px-[14px] py-[9px] relative rounded-[19px] whitespace-nowrap" data-node-id="2:1079" data-name="DanmakuInput">
          <p className="relative shrink-0 text-[#646a73] text-[12px]" data-node-id="2:1080" style={{ fontVariationSettings: '"opsz" 14' }}>
            发一条弹幕参与互动...
          </p>
          <p className="relative shrink-0 text-[#8f969e] text-[13px]" data-node-id="2:1081" style={{ fontVariationSettings: '"opsz" 14' }}>
            😊
          </p>
        </div>
        <div className="bg-[#70f59a1f] border border-[#70f59a47] border-solid content-stretch flex gap-[5px] items-center overflow-clip px-[12px] py-[8px] relative rounded-[18px] shrink-0" data-node-id="2:1082" data-name="LikeButton">
          <div className="relative shrink-0 size-[15px]" data-node-id="2:1083" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
          </div>
          <p className="[word-break:break-word] font-['DM_Sans:Bold'] font-bold leading-[normal] relative shrink-0 text-[#70f59a] text-[11px] whitespace-nowrap" data-node-id="2:1085" style={{ fontVariationSettings: '"opsz" 14' }}>
            2.8万
          </p>
        </div>
      </div>
    </div>
  );
}