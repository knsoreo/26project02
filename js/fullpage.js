/* global fullpage */

new fullpage("#fullpage", {
    licenseKey: "OPEN-SOURCE-GPLV3-LICENSE",
    anchors: ["intro", "product", "online", "community", "siteinfo"],
    menu: "#header-menu",
    navigation: true,
    navigationPosition: "right",
    navigationTooltips: ["회사소개", "제품소개", "온라인", "커뮤니티", ""],
    showActiveTooltip: true,
    slidesNavigation: false,
    fixedElements: "#site-header",
    /* true면 fp-tableCell 등으로 내부 스크롤이 생겨 휠 전환이 막히는 경우가 많음 */
    verticalCentered: false,
    scrollBar: false,
    scrollingSpeed: 700,
  });
  