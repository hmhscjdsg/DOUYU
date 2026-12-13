const assetPathPrefix = "https://www.figma.com/api/mcp/asset/397a8763-f769-4f3f-a856-402defd6d9f0";
const imgFrame = `${assetPathPrefix}/e98d0b6cf0dd3876.png`;
const imgFrame1 = `${assetPathPrefix}/bc27d613ea50d998.png`;
const imgIcon = `${assetPathPrefix}/d44b306619d2266b.svg`;
const imgEllipse = `${assetPathPrefix}/f8651db5feeabe0b.svg`;

export default function SearchPage() {
  return (
    <div className="bg-[#0d0f12] relative size-full" data-node-id="10:119" data-name="SearchPage (搜索页)">
      <div className="absolute content-stretch flex flex-col items-start left-0 overflow-clip top-0 w-[402px]" data-node-id="10:120" data-name="SearchContent">
        <div className="content-stretch flex gap-[12px] items-center overflow-clip pb-[12px] pt-[48px] px-[18px] relative shrink-0 w-full" data-node-id="10:121" data-name="SearchHeader">
          <div className="bg-[#181b20] border border-[#70f59a5c] border-solid content-stretch flex flex-[1_0_0] h-[40px] items-center justify-between min-w-px overflow-clip px-[12px] relative rounded-[12px]" data-node-id="10:122" data-name="SearchInput">
            <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="10:123" data-name="Frame">
              <div className="relative shrink-0 size-[16px]" data-node-id="10:124" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
              </div>
              <p className="[word-break:break-word] font-['DM_Sans:Medium'] font-medium leading-[normal] relative shrink-0 text-[#f3f4f6] text-[13px] whitespace-nowrap" data-node-id="10:127" style={{ fontVariationSettings: '"opsz" 14' }}>
                峡谷巅峰赛
              </p>
              <div className="bg-[#70f59a] h-[15px] relative rounded-[1px] shrink-0 w-[2px]" data-node-id="10:128" data-name="Rectangle" />
            </div>
            <div className="bg-[#2a2f38] content-stretch flex items-center justify-center overflow-clip relative rounded-[9px] shrink-0 size-[18px]" data-node-id="10:129" data-name="ClearBtn">
              <p className="[word-break:break-word] font-['DM_Sans:Bold'] font-bold leading-[normal] relative shrink-0 text-[#9fa4ac] text-[12px] whitespace-nowrap" data-node-id="10:130" style={{ fontVariationSettings: '"opsz" 14' }}>
                ×
              </p>
            </div>
          </div>
          <p className="[word-break:break-word] font-['DM_Sans:Medium'] font-medium leading-[normal] relative shrink-0 text-[#9fa4ac] text-[13px] whitespace-nowrap" data-node-id="10:131" style={{ fontVariationSettings: '"opsz" 14' }}>
            取消
          </p>
        </div>
        <div className="border-[#ffffff0d] border-b border-solid content-stretch flex gap-[26px] items-center overflow-clip px-[18px] relative shrink-0 w-full" data-node-id="10:132" data-name="SearchScopeTabs">
          <div className="content-stretch flex flex-col gap-[8px] items-center overflow-clip pt-[8px] relative shrink-0" data-node-id="10:133" data-name="Frame">
            <p className="[word-break:break-word] font-['DM_Sans:Bold'] font-bold leading-[normal] relative shrink-0 text-[#f3f4f6] text-[13px] whitespace-nowrap" data-node-id="10:134" style={{ fontVariationSettings: '"opsz" 14' }}>
              综合
            </p>
            <div className="bg-[#70f59a] h-[2px] relative rounded-[1px] shrink-0 w-[28px]" data-node-id="10:135" data-name="Rectangle" />
          </div>
          <div className="content-stretch flex flex-col items-center overflow-clip py-[8px] relative shrink-0" data-node-id="10:136" data-name="Frame">
            <p className="[word-break:break-word] font-['DM_Sans:Medium'] font-medium leading-[normal] relative shrink-0 text-[#646a73] text-[13px] whitespace-nowrap" data-node-id="10:137" style={{ fontVariationSettings: '"opsz" 14' }}>
              直播
            </p>
          </div>
          <div className="content-stretch flex flex-col items-center overflow-clip py-[8px] relative shrink-0" data-node-id="10:138" data-name="Frame">
            <p className="[word-break:break-word] font-['DM_Sans:Medium'] font-medium leading-[normal] relative shrink-0 text-[#646a73] text-[13px] whitespace-nowrap" data-node-id="10:139" style={{ fontVariationSettings: '"opsz" 14' }}>
              视频
            </p>
          </div>
          <div className="content-stretch flex flex-col items-center overflow-clip py-[8px] relative shrink-0" data-node-id="10:140" data-name="Frame">
            <p className="[word-break:break-word] font-['DM_Sans:Medium'] font-medium leading-[normal] relative shrink-0 text-[#646a73] text-[13px] whitespace-nowrap" data-node-id="10:141" style={{ fontVariationSettings: '"opsz" 14' }}>
              主播
            </p>
          </div>
          <div className="content-stretch flex flex-col items-center overflow-clip py-[8px] relative shrink-0" data-node-id="10:142" data-name="Frame">
            <p className="[word-break:break-word] font-['DM_Sans:Medium'] font-medium leading-[normal] relative shrink-0 text-[#646a73] text-[13px] whitespace-nowrap" data-node-id="10:143" style={{ fontVariationSettings: '"opsz" 14' }}>
              鱼吧
            </p>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[20px] items-start overflow-clip pb-[24px] pt-[18px] px-[18px] relative shrink-0 w-full" data-node-id="10:144" data-name="MainContent">
          <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="10:145" data-name="RecentSearchSection">
            <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[normal] overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="10:146" data-name="Frame">
              <p className="font-['DM_Sans:Bold'] font-bold relative shrink-0 text-[#f3f4f6] text-[16px]" data-node-id="10:147" style={{ fontVariationSettings: '"opsz" 14' }}>
                最近搜索
              </p>
              <p className="font-['DM_Sans:Regular'] font-normal relative shrink-0 text-[#646a73] text-[12px]" data-node-id="10:148" style={{ fontVariationSettings: '"opsz" 14' }}>
                清空
              </p>
            </div>
            <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0" data-node-id="10:149" data-name="Frame">
              <div className="bg-[#181b20] border border-[#ffffff0d] border-solid content-stretch flex items-start overflow-clip px-[12px] py-[6px] relative rounded-[16px] shrink-0" data-node-id="10:150" data-name="Frame">
                <p className="[word-break:break-word] font-['DM_Sans:Regular'] font-normal leading-[normal] relative shrink-0 text-[#d1d5db] text-[12px] whitespace-nowrap" data-node-id="10:151" style={{ fontVariationSettings: '"opsz" 14' }}>
                  天穹 vs 赤焰
                </p>
              </div>
              <div className="bg-[#181b20] border border-[#ffffff0d] border-solid content-stretch flex items-start overflow-clip px-[12px] py-[6px] relative rounded-[16px] shrink-0" data-node-id="10:152" data-name="Frame">
                <p className="[word-break:break-word] font-['DM_Sans:Regular'] font-normal leading-[normal] relative shrink-0 text-[#d1d5db] text-[12px] whitespace-nowrap" data-node-id="10:153" style={{ fontVariationSettings: '"opsz" 14' }}>
                  曜光电竞
                </p>
              </div>
              <div className="bg-[#181b20] border border-[#ffffff0d] border-solid content-stretch flex items-start overflow-clip px-[12px] py-[6px] relative rounded-[16px] shrink-0" data-node-id="10:154" data-name="Frame">
                <p className="[word-break:break-word] font-['DM_Sans:Regular'] font-normal leading-[normal] relative shrink-0 text-[#d1d5db] text-[12px] whitespace-nowrap" data-node-id="10:155" style={{ fontVariationSettings: '"opsz" 14' }}>
                  机甲都市
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0" data-node-id="10:156" data-name="Frame">
              <div className="bg-[#181b20] border border-[#ffffff0d] border-solid content-stretch flex items-start overflow-clip px-[12px] py-[6px] relative rounded-[16px] shrink-0" data-node-id="10:157" data-name="Frame">
                <p className="[word-break:break-word] font-['DM_Sans:Regular'] font-normal leading-[normal] relative shrink-0 text-[#d1d5db] text-[12px] whitespace-nowrap" data-node-id="10:158" style={{ fontVariationSettings: '"opsz" 14' }}>
                  春季赛总决赛
                </p>
              </div>
              <div className="bg-[#181b20] border border-[#ffffff0d] border-solid content-stretch flex items-start overflow-clip px-[12px] py-[6px] relative rounded-[16px] shrink-0" data-node-id="10:159" data-name="Frame">
                <p className="[word-break:break-word] font-['DM_Sans:Regular'] font-normal leading-[normal] relative shrink-0 text-[#d1d5db] text-[12px] whitespace-nowrap" data-node-id="10:160" style={{ fontVariationSettings: '"opsz" 14' }}>
                  云端小镇建造
                </p>
              </div>
              <div className="bg-[#181b20] border border-[#ffffff0d] border-solid content-stretch flex items-start overflow-clip px-[12px] py-[6px] relative rounded-[16px] shrink-0" data-node-id="10:161" data-name="Frame">
                <p className="[word-break:break-word] font-['DM_Sans:Regular'] font-normal leading-[normal] relative shrink-0 text-[#d1d5db] text-[12px] whitespace-nowrap" data-node-id="10:162" style={{ fontVariationSettings: '"opsz" 14' }}>
                  BO5 决胜局
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="10:163" data-name="TrendingSearchSection">
            <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[normal] overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="10:164" data-name="Frame">
              <p className="font-['DM_Sans:Bold'] font-bold relative shrink-0 text-[#f3f4f6] text-[16px]" data-node-id="10:165" style={{ fontVariationSettings: '"opsz" 14' }}>
                实时热搜
              </p>
              <p className="font-['DM_Sans:Regular'] font-normal relative shrink-0 text-[#646a73] text-[12px]" data-node-id="10:166" style={{ fontVariationSettings: '"opsz" 14' }}>
                每 5 分钟更新
              </p>
            </div>
            <div className="bg-[#15181d] border border-[#ffffff0a] border-solid content-stretch flex flex-col gap-[13px] items-start overflow-clip p-[14px] relative rounded-[14px] shrink-0 w-full" data-node-id="10:167" data-name="TrendingListCard">
              <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="10:168" data-name="TrendItem-1">
                <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="10:169" data-name="Frame">
                  <p className="[word-break:break-word] font-['DM_Sans:ExtraBold'] font-extrabold leading-[normal] relative shrink-0 text-[#ff4057] text-[14px] whitespace-nowrap" data-node-id="10:170" style={{ fontVariationSettings: '"opsz" 14' }}>
                    1
                  </p>
                  <p className="[word-break:break-word] font-['DM_Sans:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#f3f4f6] text-[13px] whitespace-nowrap" data-node-id="10:171" style={{ fontVariationSettings: '"opsz" 14' }}>
                    天穹 vs 赤焰 冠军之夜
                  </p>
                  <div className="bg-[#ff526929] content-stretch flex items-start overflow-clip px-[5px] py-px relative rounded-[4px] shrink-0" data-node-id="10:172" data-name="Frame">
                    <p className="[word-break:break-word] font-['DM_Sans:Bold'] font-bold leading-[normal] relative shrink-0 text-[#ff5269] text-[9px] whitespace-nowrap" data-node-id="10:173" style={{ fontVariationSettings: '"opsz" 14' }}>
                      热
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['DM_Sans:Regular'] font-normal leading-[normal] relative shrink-0 text-[#646a73] text-[11px] whitespace-nowrap" data-node-id="10:174" style={{ fontVariationSettings: '"opsz" 14' }}>
                  86.4万
                </p>
              </div>
              <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="10:175" data-name="TrendItem-2">
                <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="10:176" data-name="Frame">
                  <p className="[word-break:break-word] font-['DM_Sans:ExtraBold'] font-extrabold leading-[normal] relative shrink-0 text-[#f97316] text-[14px] whitespace-nowrap" data-node-id="10:177" style={{ fontVariationSettings: '"opsz" 14' }}>
                    2
                  </p>
                  <p className="[word-break:break-word] font-['DM_Sans:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#f3f4f6] text-[13px] whitespace-nowrap" data-node-id="10:178" style={{ fontVariationSettings: '"opsz" 14' }}>
                    决胜局盲僧丝血极限反杀
                  </p>
                  <div className="bg-[#70f59a29] content-stretch flex items-start overflow-clip px-[5px] py-px relative rounded-[4px] shrink-0" data-node-id="10:179" data-name="Frame">
                    <p className="[word-break:break-word] font-['DM_Sans:Bold'] font-bold leading-[normal] relative shrink-0 text-[#70f59a] text-[9px] whitespace-nowrap" data-node-id="10:180" style={{ fontVariationSettings: '"opsz" 14' }}>
                      新
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['DM_Sans:Regular'] font-normal leading-[normal] relative shrink-0 text-[#646a73] text-[11px] whitespace-nowrap" data-node-id="10:181" style={{ fontVariationSettings: '"opsz" 14' }}>
                  52.1万
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[normal] overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="10:182" data-name="TrendItem-3">
                <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="10:183" data-name="Frame">
                  <p className="font-['DM_Sans:ExtraBold'] font-extrabold relative shrink-0 text-[#eab308] text-[14px]" data-node-id="10:184" style={{ fontVariationSettings: '"opsz" 14' }}>
                    3
                  </p>
                  <p className="font-['DM_Sans:Regular'] font-normal relative shrink-0 text-[#f3f4f6] text-[13px]" data-node-id="10:185" style={{ fontVariationSettings: '"opsz" 14' }}>
                    机甲纪元 零伤通关全流程
                  </p>
                </div>
                <p className="font-['DM_Sans:Regular'] font-normal relative shrink-0 text-[#646a73] text-[11px]" data-node-id="10:186" style={{ fontVariationSettings: '"opsz" 14' }}>
                  38.9万
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[normal] overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="10:187" data-name="TrendItem-4">
                <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="10:188" data-name="Frame">
                  <p className="font-['DM_Sans:ExtraBold'] font-extrabold relative shrink-0 text-[#646a73] text-[14px]" data-node-id="10:189" style={{ fontVariationSettings: '"opsz" 14' }}>
                    4
                  </p>
                  <p className="font-['DM_Sans:Regular'] font-normal relative shrink-0 text-[#f3f4f6] text-[13px]" data-node-id="10:190" style={{ fontVariationSettings: '"opsz" 14' }}>
                    曜光电竞 复盘第四局视野
                  </p>
                </div>
                <p className="font-['DM_Sans:Regular'] font-normal relative shrink-0 text-[#646a73] text-[11px]" data-node-id="10:191" style={{ fontVariationSettings: '"opsz" 14' }}>
                  24.5万
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[normal] overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="10:192" data-name="TrendItem-5">
                <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="10:193" data-name="Frame">
                  <p className="font-['DM_Sans:ExtraBold'] font-extrabold relative shrink-0 text-[#646a73] text-[14px]" data-node-id="10:194" style={{ fontVariationSettings: '"opsz" 14' }}>
                    5
                  </p>
                  <p className="font-['DM_Sans:Regular'] font-normal relative shrink-0 text-[#f3f4f6] text-[13px]" data-node-id="10:195" style={{ fontVariationSettings: '"opsz" 14' }}>
                    云端小镇 空岛建筑蓝图
                  </p>
                </div>
                <p className="font-['DM_Sans:Regular'] font-normal relative shrink-0 text-[#646a73] text-[11px]" data-node-id="10:196" style={{ fontVariationSettings: '"opsz" 14' }}>
                  18.2万
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[normal] overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="12:22" data-name="TrendItem-6">
                <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="12:23" data-name="Frame">
                  <p className="font-['DM_Sans:ExtraBold'] font-extrabold relative shrink-0 text-[#646a73] text-[14px]" data-node-id="12:24" style={{ fontVariationSettings: '"opsz" 14' }}>
                    6
                  </p>
                  <p className="font-['DM_Sans:Regular'] font-normal relative shrink-0 text-[#f3f4f6] text-[13px]" data-node-id="12:25" style={{ fontVariationSettings: '"opsz" 14' }}>
                    2026 春季赛完整赛程表
                  </p>
                </div>
                <p className="font-['DM_Sans:Regular'] font-normal relative shrink-0 text-[#646a73] text-[11px]" data-node-id="12:26" style={{ fontVariationSettings: '"opsz" 14' }}>
                  14.9万
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[normal] overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="12:27" data-name="TrendItem-7">
                <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="12:28" data-name="Frame">
                  <p className="font-['DM_Sans:ExtraBold'] font-extrabold relative shrink-0 text-[#646a73] text-[14px]" data-node-id="12:29" style={{ fontVariationSettings: '"opsz" 14' }}>
                    7
                  </p>
                  <p className="font-['DM_Sans:Regular'] font-normal relative shrink-0 text-[#f3f4f6] text-[13px]" data-node-id="12:30" style={{ fontVariationSettings: '"opsz" 14' }}>
                    NOVA PLAY 4K 蓝光画质对比
                  </p>
                </div>
                <p className="font-['DM_Sans:Regular'] font-normal relative shrink-0 text-[#646a73] text-[11px]" data-node-id="12:31" style={{ fontVariationSettings: '"opsz" 14' }}>
                  11.3万
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="10:197" data-name="GuessYouLikeSection">
            <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[normal] overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="10:198" data-name="Frame">
              <p className="font-['DM_Sans:Bold'] font-bold relative shrink-0 text-[#f3f4f6] text-[16px]" data-node-id="10:199" style={{ fontVariationSettings: '"opsz" 14' }}>
                猜你想看
              </p>
              <p className="font-['DM_Sans:Regular'] font-normal relative shrink-0 text-[#646a73] text-[12px]" data-node-id="10:200" style={{ fontVariationSettings: '"opsz" 14' }}>
                换一批
              </p>
            </div>
            <div className="bg-[#15181d] border border-[#70f59a29] border-solid content-stretch flex gap-[12px] items-center overflow-clip pl-[10px] pr-[12px] py-[10px] relative rounded-[13px] shrink-0 w-full" data-node-id="10:201" data-name="LivePreviewCard">
              <div className="h-[68px] overflow-clip relative rounded-[8px] shrink-0 w-[120px]" data-node-id="10:202" data-name="Frame">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full" src={imgFrame} />
                <div className="absolute bg-[#ff4057] content-stretch flex gap-[4px] items-center left-[6px] overflow-clip px-[6px] py-[2px] rounded-[6px] top-[6px]" data-node-id="10:203" data-name="Frame">
                  <div className="relative shrink-0 size-[4px]" data-node-id="10:204" data-name="Ellipse">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse} />
                  </div>
                  <p className="[word-break:break-word] font-['DM_Sans:Bold'] font-bold leading-[normal] relative shrink-0 text-[9px] text-white whitespace-nowrap" data-node-id="10:205" style={{ fontVariationSettings: '"opsz" 14' }}>
                    LIVE
                  </p>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start leading-[normal] min-w-px overflow-clip relative" data-node-id="10:206" data-name="Frame">
                <p className="font-['DM_Sans:Bold'] font-bold h-[19px] relative shrink-0 text-[#f3f4f6] text-[13px] w-[210px]" data-node-id="10:207" style={{ fontVariationSettings: '"opsz" 14' }}>
                  天穹 vs 赤焰｜总决赛第4局
                </p>
                <p className="font-['DM_Sans:Regular'] font-normal h-[16px] relative shrink-0 text-[#8f969e] text-[11px] w-[210px]" data-node-id="10:208" style={{ fontVariationSettings: '"opsz" 14' }}>
                  NOVA 官方直播间 · 86.4万在看
                </p>
                <p className="font-['DM_Sans:SemiBold'] font-semibold relative shrink-0 text-[#70f59a] text-[11px] whitespace-nowrap" data-node-id="10:209" style={{ fontVariationSettings: '"opsz" 14' }}>
                  进入直播间 ›
                </p>
              </div>
            </div>
            <div className="bg-[#15181d] border border-[#ffffff0a] border-solid content-stretch flex gap-[12px] items-center overflow-clip pl-[10px] pr-[12px] py-[10px] relative rounded-[13px] shrink-0 w-full" data-node-id="12:32" data-name="VodPreviewCard">
              <div className="h-[68px] overflow-clip relative rounded-[8px] shrink-0 w-[120px]" data-node-id="12:33" data-name="Frame">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full" src={imgFrame1} />
                <div className="absolute bg-[#07080bcc] content-stretch flex items-start left-[80px] overflow-clip px-[5px] py-[2px] rounded-[4px] top-[46px]" data-node-id="12:34" data-name="Frame">
                  <p className="[word-break:break-word] font-['DM_Sans:Medium'] font-medium leading-[normal] relative shrink-0 text-[#f3f4f6] text-[9px] whitespace-nowrap" data-node-id="12:35" style={{ fontVariationSettings: '"opsz" 14' }}>
                    45:03
                  </p>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start leading-[normal] min-w-px overflow-clip relative" data-node-id="12:36" data-name="Frame">
                <p className="font-['DM_Sans:Bold'] font-bold h-[19px] relative shrink-0 text-[#f3f4f6] text-[13px] w-[210px]" data-node-id="12:37" style={{ fontVariationSettings: '"opsz" 14' }}>
                  绝境翻盘！决胜局全程高能
                </p>
                <p className="font-['DM_Sans:Regular'] font-normal h-[16px] relative shrink-0 text-[#8f969e] text-[11px] w-[210px]" data-node-id="12:38" style={{ fontVariationSettings: '"opsz" 14' }}>
                  曜光电竞 · 82.4万次观看
                </p>
                <p className="font-['DM_Sans:SemiBold'] font-semibold relative shrink-0 text-[#8f969e] text-[11px] whitespace-nowrap" data-node-id="12:39" style={{ fontVariationSettings: '"opsz" 14' }}>
                  观看完整回放 ›
                </p>
              </div>
            </div>
          </div>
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