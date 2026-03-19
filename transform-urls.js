#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const sourcePath = './original markdowns';
const outputPath = './output markdowns';

const S3_DOMAIN = 'https://dh04d0ixzuvjt.cloudfront.net';

const MEDIA_PATHS =[
    "10-cybersecurity-tips-and-best-practices-for-your-web3-business/1.png",
    "10-cybersecurity-tips-and-best-practices-for-your-web3-business/2.png",
    "10-cybersecurity-tips-and-best-practices-for-your-web3-business/3.png",
    "10-cybersecurity-tips-and-best-practices-for-your-web3-business/cover.png",
    "10-tips-cryptowallet/1.png",
    "10-tips-cryptowallet/2.png",
    "10-tips-cryptowallet/cover.png",
    "EBC23/1.webp",
    "EBC23/2.webp",
    "EBC23/3.webp",
    "EBC23/cover.png",
    "a-guide-to-crypto-airdrops/1.png",
    "a-guide-to-crypto-airdrops/2.png",
    "a-guide-to-crypto-airdrops/cover.png",
    "a-guide-toa-anti-money-laundering/1.png",
    "a-guide-toa-anti-money-laundering/2.png",
    "a-guide-toa-anti-money-laundering/cover.png",
    "apeswap-cybercope-case-study/1.png",
    "apeswap-cybercope-case-study/2.png",
    "apeswap-cybercope-case-study/cover.png",
    "apollo-academy-webinar-sustainable-yield-farming/cover.png",
    "apy-vs-apr-what-are-the-differences/1.png",
    "apy-vs-apr-what-are-the-differences/2.png",
    "apy-vs-apr-what-are-the-differences/cover.png",
    "beginners-guide-to-crypto-invest-in-2022/cover.png",
    "binance_smart_chain_audits/1.png",
    "binance_smart_chain_audits/2.png",
    "binance_smart_chain_audits/3.png",
    "binance_smart_chain_audits/4.png",
    "binance_smart_chain_audits/cover.png",
    "blockchain-expo-2022-amsterdam/cover.png",
    "bsc-token-audit-a-complete-guide/1.png",
    "bsc-token-audit-a-complete-guide/cover.png",
    "bucket/1681984095905-Screenshot 2023-04-20 at 12.48.02 PM.png",
    "bucket/1681985729175-Screenshot 2023-04-20 at 12.48.02 PM.png",
    "bucket/1682072005390-test.png",
    "bucket/1682322864701-inheritance-original (1).png",
    "bucket/1682587952349-image8.jpg",
    "bucket/1682591847501-Top Online Courses to Become a Smart Contract Auditor.png",
    "bucket/1682591871399-image6.jpg",
    "bucket/1682591900671-image5.png",
    "bucket/1682591944055-image10.png",
    "bucket/1682594903429-Top Online Courses to Become a Smart Contract Auditor.png",
    "bucket/1682594946761-image9.png",
    "bucket/1682596090817-image1.png",
    "bucket/1682596138439-image7.jpg",
    "bucket/1682596175951-image11.png",
    "bucket/1682596209320-image8.jpg",
    "bucket/1682596239239-image6.jpg",
    "bucket/1682596283927-image5.png",
    "bucket/1682596320767-image10.png",
    "bucket/1682596361988-image2.png",
    "bucket/1682596401248-image3.png",
    "bucket/1683621110708-Blockchain Security Services A Definitive Guide.png",
    "bucket/1683710366165-Blockchain Security Services A Definitive Guide (1).png",
    "bucket/1683713432325-Blockchain Security Services A Definitive Guide (1).png",
    "bucket/1683715063101-Blockchain Security Services A Definitive Guide (2).png",
    "bucket/1683721156723-Security Audit Reports_ What to Look For.zip",
    "bucket/1683721167990-image1.png",
    "bucket/1683721199028-image11.png",
    "bucket/1683721234522-image6.png",
    "bucket/1683721581195-security audit reports (1).png",
    "bucket/1683721661518-image7.png",
    "bucket/1683721740350-image9.png",
    "bucket/1683721772936-image3.png",
    "bucket/1683721785064-image5.png",
    "bucket/1683721826249-image2.png",
    "bucket/1683721852415-image9.png",
    "bucket/1683721859525-image5.png",
    "bucket/1683721864754-image3.png",
    "bucket/1683721887722-image4.png",
    "bucket/1683721897711-image10.png",
    "bucket/1683721946515-image11.png",
    "bucket/1683721968329-image1.png",
    "bucket/1683721977169-image4.png",
    "bucket/1683810533383-inheritance-original.png",
    "bucket/1683810557182-inheritance-original.png",
    "bucket/1684317525484-image4.png",
    "bucket/1684317629370-image2.png",
    "bucket/1684317832902-image1.png",
    "bucket/1684317955119-image3.png",
    "bucket/1685113287222-image4.png",
    "bucket/1685113319471-image2.png",
    "bucket/1685113428208-image5.png",
    "bucket/1685113488119-image1.png",
    "bucket/1685113524897-image3.png",
    "bucket/1685619393425-image1.png",
    "bucket/1685619470399-image3.jpg",
    "bucket/1685619565408-image2.png",
    "bucket/1686051258302-image3.png",
    "bucket/1686051480823-image1.png",
    "bucket/1686051648259-image4.png",
    "bucket/1686052209294-image2.png",
    "bucket/1686651667466-KYC For Smart Contract Developers_ A Complete Guide.docx.zip",
    "bucket/1686651806490-image1.png",
    "bucket/1686651871315-image3.png",
    "bucket/1686651921590-image2.png",
    "bucket/1687431128710-image3.png",
    "bucket/1687431161927-image4.png",
    "bucket/1687431235099-image2.png",
    "bucket/1687431299560-image1.png",
    "bucket/1687862890766-image1.png",
    "bucket/1687862954076-image4.png",
    "bucket/1687863030332-image3.png",
    "bucket/1687863038979-image2.png",
    "bucket/1688021545675-ctk-logo-ver-white.png",
    "bucket/1688021561934-ctk-logo-hor-white.png",
    "bucket/1688021571302-ctk-logo-hor-white.png",
    "bucket/1688021713478-svgexport-1.png",
    "bucket/1688021772775-2023-06-29_09h55_56.png",
    "bucket/1688021802143-2023-06-29_09h56_34.png",
    "bucket/1688021842232-2023-06-29_09h57_12.png",
    "bucket/1688021872872-2023-06-29_09h57_46.png",
    "bucket/1688115673726-image1.png",
    "bucket/1689159539784-image3.png",
    "bucket/1689160045999-image2.png",
    "bucket/1689160082061-image1.png",
    "bucket/1689160132689-image4.png",
    "bucket/1689160148588-image6.png",
    "bucket/1689160168549-image5.png",
    "bucket/1689931712804-image4.png",
    "bucket/1689931747898-image3.png",
    "bucket/1689931774044-image1.png",
    "bucket/1689931796628-image2.png",
    "bucket/1690552377683-image5.png",
    "bucket/1690552479693-image2.png",
    "bucket/1690552646048-image4.png",
    "bucket/1690552752657-image1.png",
    "bucket/1690552802491-image7.png",
    "bucket/1690552846007-image6.png",
    "bucket/1690552881945-image3.png",
    "bucket/1690962539199-image2.png",
    "bucket/1690962566381-image1.jpg",
    "bucket/1691581783983-image5.png",
    "bucket/1691582604281-image4.png",
    "bucket/1691582630846-image2.png",
    "bucket/1691582667143-image1.png",
    "bucket/1691582688709-image3.png",
    "bucket/1692793221284-image1.png",
    "bucket/1693897757311-SafetyDetectives  Interview with Thanos Tsavlis.png",
    "bucket/1694600496619-image3.png",
    "bucket/1694600691815-image5.png",
    "bucket/1694600927230-image1.png",
    "bucket/1694602047611-image4.png",
    "bucket/1694602142652-image2.png",
    "bucket/1695280537345-image3.png",
    "bucket/1695281123216-image1.png",
    "bucket/1695281140601-image2.png",
    "bucket/1695281167374-image9.png",
    "bucket/1695281186856-image8.png",
    "bucket/1695281220245-image10.png",
    "bucket/1695281234795-image5.png",
    "bucket/1695281271459-image6.png",
    "bucket/1695281290576-image4.png",
    "bucket/1695281308468-image11.png",
    "bucket/1695281328148-image7.png",
    "bucket/1695730217181-image6.png",
    "bucket/1695730249582-image3.png",
    "bucket/1695730507389-image7.png",
    "bucket/1695730559036-image10.png",
    "bucket/1695730632176-image9.png",
    "bucket/1695730673324-image1.png",
    "bucket/1695731747206-image8.png",
    "bucket/1695731777897-image4.png",
    "bucket/1695731821162-image2.png",
    "bucket/1695731848351-image5.png",
    "bucket/1695732064115-image7.png",
    "bucket/1697188297350-image2.png",
    "bucket/1697188375868-image3.png",
    "bucket/1697188458725-image1.png",
    "bucket/1697188522617-image4.png",
    "bucket/1697190229805-Copy of l2 blockchain (2).png",
    "bucket/1697190296944-Copy of l2 blockchain (2).png",
    "bucket/1698311327422-image5.png",
    "bucket/1698311475659-image2.png",
    "bucket/1698311560667-image1.png",
    "bucket/1698311613588-image4.png",
    "bucket/1698311654807-image3.png",
    "bucket/1698834440176-image1.png",
    "bucket/1698834642641-image2.png",
    "bucket/1699974333792-image1.png",
    "bucket/1700657901463-1.png",
    "bucket/1700737420602-3.png",
    "bucket/1700742445895-5.png",
    "bucket/1700819367631-4.png",
    "bucket/1701160584908-Copy of Gas Optimization Audit Everything You Need To Know.png",
    "bucket/1701165316284-2023-11-28_11h55_08.png",
    "bucket/1701165347653-image9.png",
    "bucket/1701165368522-image3.png",
    "bucket/1701165410272-image1.png",
    "bucket/1701165438220-image6.png",
    "bucket/1701165465600-image7.png",
    "bucket/1701165493890-image4.png",
    "bucket/1701165514705-image2.png",
    "bucket/1701165521008-image5.png",
    "bucket/1701165541049-image2.png",
    "bucket/1701165770595-image8.png",
    "bucket/1701937353661-excellence.png",
    "bucket/1703751607356-image6.png",
    "bucket/1703751704514-image13.png",
    "bucket/1703751746761-image5.png",
    "bucket/1703751846212-image4.png",
    "bucket/1703751894489-image7.png",
    "bucket/1703751987940-image10.png",
    "bucket/1703752029818-image9.png",
    "bucket/1703752086777-image3.png",
    "bucket/1703752154852-image1.png",
    "bucket/1703752203603-image11.png",
    "bucket/1703752292177-image12.png",
    "bucket/1703752328611-image14.png",
    "bucket/1703752361487-image2.png",
    "bucket/1703752432191-image8.png",
    "bucket/1704873842044-Token2049 (1).png",
    "bucket/1704873897649-2024-01-10_10h01_29.png",
    "bucket/1705405970504-image2.png",
    "bucket/1705406019693-image5.png",
    "bucket/1705406045969-image3.png",
    "bucket/1705406076778-image4.png",
    "bucket/1705406093013-image1.png",
    "bucket/1705745599993-1.png",
    "bucket/1705746130145-4.png",
    "bucket/1705746266198-3.png",
    "bucket/1705752206933-2.png",
    "bucket/1705759476524-5.png",
    "bucket/1705759553854-6.png",
    "bucket/1706020578787-image3.png",
    "bucket/1706023389894-image2.png",
    "bucket/1706023456436-image4.png",
    "bucket/1706023474924-image2.png",
    "bucket/1706023508323-image5.png",
    "bucket/1706023574705-image1.png",
    "bucket/1706023671855-image6.png",
    "bucket/1706185629608-Copy of Gas Optimization Audit Everything You Need To Know (1).png",
    "bucket/1706185650444-10 Best Smart Contract Auditing Companies in 2024.png",
    "bucket/1706188943120-2024-01-25_15h22_01.png",
    "bucket/1706188998974-2024-01-25_15h22_01.png",
    "bucket/1706191385595-image4.png",
    "bucket/1706192227025-image3.png",
    "bucket/1706192249613-image5.png",
    "bucket/1706192368390-image1.png",
    "bucket/1706192398941-image2.png",
    "bucket/1706192434752-image6.png",
    "bucket/1706525232266-What is Wash Trading in Crypto.png",
    "bucket/1706525927350-image3.png",
    "bucket/1706525956455-image2.png",
    "bucket/1706526010312-image1.png",
    "bucket/1706526031491-image4.png",
    "bucket/1706958972983-Binance Smart Contract Audit A Complete Guide.png",
    "bucket/1706959161562-Binance Smart Contract Audit A Complete Guide.png",
    "bucket/1706968488800-What is an NFT Swap Order Scam and How To Avoid It.png",
    "bucket/1706970476634-image2.png",
    "bucket/1706970519408-image3.png",
    "bucket/1707320926996-Sandwich Attacks in Crypto How To Protect Yourself.png",
    "bucket/1707321459253-image1.jpg",
    "bucket/1707424726451-image4.png",
    "bucket/1707424946264-image3.jpg",
    "bucket/1707424995456-image2.jpg",
    "bucket/1707425033436-Sandwich Attacks in Crypto How To Protect Yourself (1).png",
    "bucket/1707949659000-2.png",
    "bucket/1707949686090-4.png",
    "bucket/1707949705133-1.png",
    "bucket/1707949752151-3.png",
    "bucket/1708467786558-Top Blockchain Security Companies for Robust Protection.png",
    "bucket/1708468793384-image6.png",
    "bucket/1708469875462-image10.png",
    "bucket/1708469914009-image4.png",
    "bucket/1708469947205-image2.png",
    "bucket/1708469984392-image8.png",
    "bucket/1708470023095-image9.png",
    "bucket/1708470064228-image3.png",
    "bucket/1708470099965-image1.png",
    "bucket/1708470135002-image5.png",
    "bucket/1708470165259-image11.png",
    "bucket/1708888966526-image2.png",
    "bucket/1708889082959-image1.png",
    "bucket/1708889159969-image3.png",
    "bucket/1708889260435-image4.png",
    "bucket/1709386684354-image3.png",
    "bucket/1709386754455-image2.png",
    "bucket/1709386980955-image1.png",
    "bucket/1709387024539-image5.png",
    "bucket/1709387074405-image4.png",
    "bucket/1710194897116-image10.png",
    "bucket/1710195003880-image12.png",
    "bucket/1710195249749-image3.png",
    "bucket/1710195338006-image1.png",
    "bucket/1710195726692-image5.png",
    "bucket/1710195764426-image2.png",
    "bucket/1710195818369-image8.png",
    "bucket/1710195865754-image6.png",
    "bucket/1710195925843-image11.png",
    "bucket/1710195966516-image9.png",
    "bucket/1710196006245-image4.png",
    "bucket/1710196046979-image7.png",
    "bucket/1711441479260-What Is an ERC-20 Token And How Can You Create One.zip",
    "bucket/1711441487145-image2.png",
    "bucket/1711441510346-image5.png",
    "bucket/1711441578219-image1.png",
    "bucket/1711441659430-image4.png",
    "bucket/1711441985827-image3.png",
    "bucket/1711442193435-image5.png",
    "bucket/1711442201516-image2.png",
    "bucket/1712129858445-image2.jpg",
    "bucket/1712129931105-image1.jpg",
    "bucket/1712130033863-image3.jpg",
    "bucket/1712133547209-1.png",
    "bucket/1712133555305-2.png",
    "bucket/1712133565655-3.png",
    "bucket/1712133621326-1.png",
    "bucket/1712133627461-2.png",
    "bucket/1712133634781-3.png",
    "bucket/1712134062101-1.png",
    "bucket/1712139676816-2.png",
    "bucket/1712139694616-3.png",
    "bucket/1712140355343-1.png",
    "bucket/1712140367993-2.png",
    "bucket/1712140407491-3.png",
    "bucket/1712572295474-1.png",
    "bucket/1712572542252-Crypto Vulnerability Management Solutions A Quick Guide.png",
    "bucket/1712572732585-2.png",
    "bucket/1713872062586-image2.png",
    "bucket/1713872175611-image1.png",
    "bucket/1713872309546-image3.png",
    "bucket/1714551495126-image1.png",
    "bucket/1714551807132-image2.png",
    "bucket/1715174101675-image1.png",
    "bucket/1715179113489-image2.png",
    "bucket/1716281700987-image1.png",
    "bucket/1716281716960-image3.png",
    "bucket/1716281850451-image2.png",
    "bucket/1716281973494-image1.png",
    "bucket/1716282064121-image1.png",
    "bucket/1716282133648-image1.png",
    "bucket/1716282232081-image1.png",
    "bucket/1718187058758-image2.png",
    "bucket/1718187391871-image1.png",
    "bucket/1718187824380-image3.png",
    "bucket/1718187991092-image4.png",
    "bucket/1718188432603-Screenshot 2024-06-12 133148.png",
    "bucket/1718188515697-Screenshot 2024-06-12 133506.png",
    "bucket/1719310820710-image3.png",
    "bucket/1719311011745-image2.png",
    "bucket/1719311077211-image1.png",
    "bucket/1720070810596-image2.png",
    "bucket/1720070872825-image1.png",
    "bucket/1720070975643-image3.png",
    "bucket/1721036045429-image1.png",
    "bucket/1721036104637-image2.png",
    "bucket/1721036159364-image3.png",
    "bucket/1721895912129-1.png",
    "bucket/1721895967946-3.png",
    "bucket/1721896071199-2.png",
    "bucket/1723049721443-image2.png",
    "bucket/1723049951450-Screenshot 2024-08-07 195845.png",
    "bucket/1723050217686-image1.png",
    "bucket/1723050401595-Screenshot 2024-08-07 200621.png",
    "bucket/1723050443876-image5.jpg",
    "bucket/1723050551418-Screenshot 2024-08-07 200854.png",
    "bucket/1723050574400-image4.png",
    "bucket/1723050693665-Screenshot 2024-08-07 201120.png",
    "bucket/1723050740716-image3.jpg",
    "bucket/1724931333044-image3.jpg",
    "bucket/1724931404273-image1.png",
    "bucket/1724931460923-image2.png",
    "bucket/1725621601819-image1.jpg",
    "bucket/1726172152337-image2.jpg",
    "bucket/1726172384090-image3.jpg",
    "bucket/1726172527422-image1.jpg",
    "bucket/1727940488223-image1.jpg",
    "bucket/1727940539588-image5.png",
    "bucket/1727940659062-image4.png",
    "bucket/1727940789860-image6.png",
    "bucket/1727940924001-image3.png",
    "bucket/1727940999804-image2.jpg",
    "bucket/1729687750744-image2.png",
    "bucket/1729687810901-image3.png",
    "bucket/1729688028050-image1.jpg",
    "bucket/1730897339721-image1.jpg",
    "bucket/1730897387212-image2.png",
    "bucket/1733407070719-image3.jpg",
    "bucket/1733407106436-image2.jpg",
    "bucket/1733407116667-image1.jpg",
    "bucket/1733407201755-image2.jpg",
    "bucket/1737545613196-image1.jpg",
    "bucket/1737545670976-image3.jpg",
    "bucket/1737545753619-image2.jpg",
    "bucket/1739183209011-image2.jpg",
    "bucket/1739183868553-image3.jpg",
    "bucket/1739184229767-image1.jpg",
    "bucket/1740750897174-image1.jpg",
    "bucket/1740752190189-image3.jpg",
    "bucket/1740752219516-image2.jpg",
    "bucket/1741721681170-image3.jpg",
    "bucket/1741722059139-image1.jpg",
    "bucket/1741722300719-image2.jpg",
    "bucket/1744191113832-image1.jpg",
    "bucket/1744191237352-image2.jpg",
    "bucket/1747752071045-image1.jpg",
    "bucket/1747766065208-image2.jpg",
    "bucket/1747769922436-image1.jpg",
    "bucket/1747770216706-image2.jpg",
    "bucket/1751988314662-image2.jpg",
    "bucket/1751988381967-image1.jpg",
    "bucket/1752433773250-image1.jpg",
    "bucket/1752433840271-image3.jpg",
    "bucket/1752433913871-image2.jpg",
    "bucket/1752433999780-image4.png",
    "bucket/1752504109791-1752433773250-image1.jpg",
    "bucket/1764771185308-partnership announcement  (2).jpg",
    "bucket/1767097880255-DTCC Receives SEC Approval to Tokenize Real-World Assets.jpg",
    "bucket/1767098126539-Screenshot 2025-12-30 143508.png",
    "bucket/1767098171860-Screenshot 2025-12-23 193801.png",
    "bucket/1767098445458-ChatGPT Image 30 Δεκ 2025, 02_40_31 μ.μ..png",
    "bucket/1767955722333-Copy of DTCC Receives SEC Approval to Tokenize Real-World Assets (4).png",
    "bucket/1769412351358-blog images.webp",
    "bucket/1769437930155-KYC.webp",
    "bucket/1769438080031-AML (1).webp",
    "coinfest-asia-2022-bali/cover.png",
    "cryptonized-how-to-launch-a-token-blockchain-security-and-how-to-find-a-scam/cover.png",
    "cyberscope-and-tangible-store-audit-case-study/1.png",
    "cyberscope-and-tangible-store-audit-case-study/2.png",
    "cyberscope-and-tangible-store-audit-case-study/3.png",
    "cyberscope-and-tangible-store-audit-case-study/cover.png",
    "cyberscope-and-web23-audit-case-study/1.png",
    "cyberscope-and-web23-audit-case-study/2.png",
    "cyberscope-and-web23-audit-case-study/cover.png",
    "cyberscope-becomes-an-audit-voucher-partner-of-the-polygon-village-program/cover.png",
    "cyberscope-partners-with-geckoterminal/1.png",
    "cyberscope-partners-with-geckoterminal/cover.png",
    "cyberscope-partners-with-techstars-accelerator/1.png",
    "cyberscope-partners-with-techstars-accelerator/cover.png",
    "free-smart-contract-audit-tools-for-investors/1.png",
    "free-smart-contract-audit-tools-for-investors/2.png",
    "free-smart-contract-audit-tools-for-investors/3.png",
    "free-smart-contract-audit-tools-for-investors/4.png",
    "free-smart-contract-audit-tools-for-investors/5.png",
    "free-smart-contract-audit-tools-for-investors/6.png",
    "free-smart-contract-audit-tools-for-investors/7.png",
    "free-smart-contract-audit-tools-for-investors/cover.png",
    "how-much-does-it-cost-to-audit-a-smart-contract/1.png",
    "how-much-does-it-cost-to-audit-a-smart-contract/2.png",
    "how-much-does-it-cost-to-audit-a-smart-contract/cover.png",
    "how-to-audit-your-dapp-a-step-by-step-guide/1.png",
    "how-to-audit-your-dapp-a-step-by-step-guide/2.png",
    "how-to-audit-your-dapp-a-step-by-step-guide/3.png",
    "how-to-audit-your-dapp-a-step-by-step-guide/4.png",
    "how-to-audit-your-dapp-a-step-by-step-guide/cover.png",
    "how-to-create-your-own-bep20-token/1.png",
    "how-to-create-your-own-bep20-token/2.png",
    "how-to-create-your-own-bep20-token/cover.png",
    "how-to-do-a-basic-crypto-security-audit-to-your-smart-contract/1.png",
    "how-to-do-a-basic-crypto-security-audit-to-your-smart-contract/2.png",
    "how-to-do-a-basic-crypto-security-audit-to-your-smart-contract/cover.png",
    "how-to-get-a-pinksale-audit/1.png",
    "how-to-get-a-pinksale-audit/2.png",
    "how-to-get-a-pinksale-audit/cover.png",
    "how-to-get-a-pinksale-kyc/1.png",
    "how-to-get-a-pinksale-kyc/2.png",
    "how-to-get-a-pinksale-kyc/cover.png",
    "how_to_do_a_bsc_rug_pull_check_for_any_contract/1.png",
    "how_to_do_a_bsc_rug_pull_check_for_any_contract/2.png",
    "how_to_do_a_bsc_rug_pull_check_for_any_contract/3.png",
    "how_to_do_a_bsc_rug_pull_check_for_any_contract/4.png",
    "how_to_do_a_bsc_rug_pull_check_for_any_contract/cover.png",
    "introducing-cyberscan-contract-tool/1.png",
    "introducing-cyberscan-contract-tool/cover.png",
    "introducing-safescan/1.png",
    "introducing-safescan/cover.png",
    "origin-protocol-ogn-cyberscope-audit-case-study/1.png",
    "origin-protocol-ogn-cyberscope-audit-case-study/2.png",
    "origin-protocol-ogn-cyberscope-audit-case-study/3.png",
    "origin-protocol-ogn-cyberscope-audit-case-study/cover.png",
    "quarashi-cybercope-audit-and-consulting-case-study/1.png",
    "quarashi-cybercope-audit-and-consulting-case-study/2.png",
    "quarashi-cybercope-audit-and-consulting-case-study/cover.png",
    "security-in-blockchain-the-landscape-in-2023/1.png",
    "security-in-blockchain-the-landscape-in-2023/2.png",
    "security-in-blockchain-the-landscape-in-2023/3.png",
    "security-in-blockchain-the-landscape-in-2023/4.png",
    "security-in-blockchain-the-landscape-in-2023/5.png",
    "security-in-blockchain-the-landscape-in-2023/cover.png",
    "smart-contract-audit/cover.png",
    "smart-contract-audits-a-complete-guide/1.png",
    "smart-contract-audits-a-complete-guide/10.png",
    "smart-contract-audits-a-complete-guide/11.jpeg",
    "smart-contract-audits-a-complete-guide/2.png",
    "smart-contract-audits-a-complete-guide/3.png",
    "smart-contract-audits-a-complete-guide/4.png",
    "smart-contract-audits-a-complete-guide/5.png",
    "smart-contract-audits-a-complete-guide/6.jpeg",
    "smart-contract-audits-a-complete-guide/7.jpeg",
    "smart-contract-audits-a-complete-guide/8.jpeg",
    "smart-contract-audits-a-complete-guide/9.png",
    "smart-contract-audits-a-complete-guide/cover.png",
    "sotatek-partnership/cover.png",
    "test/CRYPTOCURRENCY_-_cryptocurrency_crypto_finance_bitcoin_FTX_-_EW_Free_AdobeStock_407741497.jpg",
    "thanos-ceo-and-cofounder-of-cyberscope-interviewed-by-bitcourier/cover.png",
    "the-importance-of-cybersecurity-in-web3-with-thanos/cover.png",
    "the-most-common-defi-hacks-and-how-to-protect-against-them/1.png",
    "the-most-common-defi-hacks-and-how-to-protect-against-them/cover.png",
    "the-top-10-cryptocurrency-hacks-of-all-time/1.png",
    "the-top-10-cryptocurrency-hacks-of-all-time/cover.png",
    "the-top-10-smart-contract-security-tools/1.png",
    "the-top-10-smart-contract-security-tools/10.png",
    "the-top-10-smart-contract-security-tools/2.png",
    "the-top-10-smart-contract-security-tools/3.png",
    "the-top-10-smart-contract-security-tools/4.png",
    "the-top-10-smart-contract-security-tools/5.png",
    "the-top-10-smart-contract-security-tools/6.png",
    "the-top-10-smart-contract-security-tools/7.png",
    "the-top-10-smart-contract-security-tools/8.png",
    "the-top-10-smart-contract-security-tools/9.png",
    "the-top-10-smart-contract-security-tools/cover.png",
    "victim-of-a-crypto-scam-see-how-you-can-recover-your-funds/1.png",
    "victim-of-a-crypto-scam-see-how-you-can-recover-your-funds/2.jpeg",
    "victim-of-a-crypto-scam-see-how-you-can-recover-your-funds/cover.png",
    "web3-penetration-testing-a-deep-dive/1.png",
    "web3-penetration-testing-a-deep-dive/2.png",
    "web3-penetration-testing-a-deep-dive/3.png",
    "web3-penetration-testing-a-deep-dive/4.png",
    "web3-penetration-testing-a-deep-dive/5.png",
    "web3-penetration-testing-a-deep-dive/cover.png",
    "what-are-algorithmic-stablecoins/1.jpg",
    "what-are-algorithmic-stablecoins/2l.jpg",
    "what-are-algorithmic-stablecoins/cover.png",
    "what-are-layer-1-and-layer-2-in-blockchains/1.png",
    "what-are-layer-1-and-layer-2-in-blockchains/2.png",
    "what-are-layer-1-and-layer-2-in-blockchains/cover.png",
    "what-are-rug-pulls-and-how-you-can-avoid-getting-scammed/1.png",
    "what-are-rug-pulls-and-how-you-can-avoid-getting-scammed/2.png",
    "what-are-rug-pulls-and-how-you-can-avoid-getting-scammed/cover.png",
    "what-are-sybil-attacks-on-the-blockchain/1.jpeg",
    "what-are-sybil-attacks-on-the-blockchain/cover.png",
    "what-is-a-crypto-bridge/1.png",
    "what-is-a-crypto-bridge/cover.png",
    "what-is-a-dao-and-how-to-create-one/cover.png",
    "what-is-a-flash-loan-in-deFi/1.png",
    "what-is-a-flash-loan-in-deFi/2.png",
    "what-is-a-flash-loan-in-deFi/cover.png",
    "what-is-a-honeypot/1.png",
    "what-is-a-honeypot/2.png",
    "what-is-a-honeypot/3.png",
    "what-is-a-honeypot/cover.png",
    "what-is-an-email-spoof-and-how-to-spot-one/1.png",
    "what-is-an-email-spoof-and-how-to-spot-one/cover.png",
    "what-is-an-nft-what-are-the-5-most-expensive-nfts-ever-sold/1.png",
    "what-is-an-nft-what-are-the-5-most-expensive-nfts-ever-sold/2.png",
    "what-is-an-nft-what-are-the-5-most-expensive-nfts-ever-sold/3.png",
    "what-is-an-nft-what-are-the-5-most-expensive-nfts-ever-sold/4.png",
    "what-is-an-nft-what-are-the-5-most-expensive-nfts-ever-sold/5.png",
    "what-is-an-nft-what-are-the-5-most-expensive-nfts-ever-sold/cover.png",
    "what-is-dogechain-a-beginners-guide/1.png",
    "what-is-dogechain-a-beginners-guide/2.png",
    "what-is-dogechain-a-beginners-guide/cover.png",
    "what-is-gamefi-and-how-can-you-earn-while-playing/1.png",
    "what-is-gamefi-and-how-can-you-earn-while-playing/2.png",
    "what-is-gamefi-and-how-can-you-earn-while-playing/cover.png",
    "what-is-phishing-in-crypto-and-how-you-can-avoid-it/1.png",
    "what-is-phishing-in-crypto-and-how-you-can-avoid-it/cover.png",
    "zero-knowledge-proof-everything-you-need-to-know/1.png",
    "zero-knowledge-proof-everything-you-need-to-know/2.png",
    "zero-knowledge-proof-everything-you-need-to-know/3.png",
    "zero-knowledge-proof-everything-you-need-to-know/4.png",
    "zero-knowledge-proof-everything-you-need-to-know/cover.png"
];


const MEDIA_LOOKUP = new Map();

MEDIA_PATHS.forEach(mediaPath => {
    const filename = path.basename(mediaPath);
    MEDIA_LOOKUP.set(filename, mediaPath);
});

function convertFirebaseToS3Url(firebaseUrl) {
    const match = firebaseUrl.match(/https:\/\/firebasestorage\.googleapis\.com\/v0\/b\/cyberscope-90197\.appspot\.com\/o\/([^?]+)\?alt=media/);
    
    if (match && match[1]) {
        const decodedPath = decodeURIComponent(match[1]);
        const firebaseFilename = path.basename(decodedPath);
        const s3Path = MEDIA_LOOKUP.get(firebaseFilename);
        
        if (s3Path) {
            const baseUrl = S3_DOMAIN.replace(/\/$/, '');
            return `${baseUrl}/${s3Path}`;
        } else {
            console.warn(`Warning: No matching media path found for: ${firebaseFilename}`);
            let cleanPath = decodedPath.replace(/^blog\//, '');
            cleanPath = cleanPath.replace(/\/+/g, '/');
            const baseUrl = S3_DOMAIN.replace(/\/$/, '');
            return `${baseUrl}/${cleanPath}`;
        }
    }
    
    return firebaseUrl;
}

function processFrontmatter(content) {
    const frontmatterRegex = /^---\n([\s\S]*?)\n---/;
    const match = content.match(frontmatterRegex);
    
    if (!match) return content;
    
    let frontmatter = match[1];
    const lines = frontmatter.split('\n');
    
    const processedLines = lines.map(line => {
        if (line.startsWith('cover:')) {
            const urlMatch = line.match(/cover:\s*(.+)/);
            if (urlMatch && urlMatch[1].includes('firebasestorage.googleapis.com')) {
                const newUrl = convertFirebaseToS3Url(urlMatch[1]);
                return `cover: ${newUrl}`;
            }
        }
        return line;
    });
    
    const newFrontmatter = processedLines.join('\n');
    return content.replace(frontmatterRegex, `---\n${newFrontmatter}\n---`);
}

function processMarkdownImages(content) {
    const markdownImageRegex = /!\[([^\]]*)\]\(([^)]+)\)/g;
    content = content.replace(markdownImageRegex, (match, alt, url) => {
        if (url.includes('firebasestorage.googleapis.com')) {
            const newUrl = convertFirebaseToS3Url(url);
            return `![${alt}](${newUrl})`;
        }
        return match;
    });
    
    const firebasePattern = /https:\/\/firebasestorage\.googleapis\.com\/v0\/b\/cyberscope-90197\.appspot\.com\/o\/([^?]+)\?alt=media/g;
    content = content.replace(firebasePattern, (match) => {
        return convertFirebaseToS3Url(match);
    });
    
    return content;
}

function ensureDirectoryExists(dirPath) {
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    }
}

function getRelativePath(fullPath) {
    return path.relative(sourcePath, fullPath);
}

function processMarkdownFile(filePath) {
    try {
        const relativeFilePath = getRelativePath(filePath);
        const outputFilePath = path.join(outputPath, relativeFilePath);
        const outputDir = path.dirname(outputFilePath);
        
        ensureDirectoryExists(outputDir);
        
        console.log(`Processing: ${relativeFilePath}`);
        
        let content = fs.readFileSync(filePath, 'utf8');
        
        content = processFrontmatter(content);
        content = processMarkdownImages(content);
        
        fs.writeFileSync(outputFilePath, content, 'utf8');
        console.log(`✓ Saved to: ${outputFilePath}`);
        
    } catch (error) {
        console.error(`✗ Error processing ${filePath}:`, error.message);
    }
}

function findMarkdownFiles(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    
    list.forEach(file => {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        
        if (stat && stat.isDirectory()) {
            results = results.concat(findMarkdownFiles(filePath));
        } else if (file.endsWith('.md')) {
            results.push(filePath);
        }
    });
    
    return results;
}

function main() {
    if (MEDIA_PATHS.length === 0) {
        console.warn('⚠️  Warning: MEDIA_PATHS array is empty!');
        console.warn('Please add your media paths to the MEDIA_PATHS array.');
        console.warn('Using fallback conversion method which may not be accurate.\n');
    } else {
        console.log(`✅ Loaded ${MEDIA_PATHS.length} media paths for lookup\n`);
    }
    
    const absoluteSourcePath = path.resolve(sourcePath);
    const absoluteOutputPath = path.resolve(outputPath);
    
    if (!fs.existsSync(absoluteSourcePath)) {
        console.error(`Source path does not exist: ${absoluteSourcePath}`);
        console.log('Please edit the sourcePath variable in the script');
        process.exit(1);
    }
    
    ensureDirectoryExists(absoluteOutputPath);
    
    const stats = fs.statSync(absoluteSourcePath);
    
    let mdFiles = [];
    
    if (stats.isDirectory()) {
        console.log(`Scanning source directory: ${absoluteSourcePath}`);
        console.log(`Output directory: ${absoluteOutputPath}`);
        console.log('---');
        mdFiles = findMarkdownFiles(absoluteSourcePath);
    } else if (stats.isFile() && absoluteSourcePath.endsWith('.md')) {
        mdFiles = [absoluteSourcePath];
        const fileName = path.basename(absoluteSourcePath);
        const finalOutputPath = path.join(absoluteOutputPath, fileName);
        console.log(`Processing single file to: ${finalOutputPath}`);
    } else {
        console.error('Source path must be a directory or a .md file');
        process.exit(1);
    }
    
    if (mdFiles.length === 0) {
        console.log('No markdown files found');
        return;
    }
    
    console.log(`Found ${mdFiles.length} markdown file(s) to process`);
    console.log(`Using S3 domain: ${S3_DOMAIN}`);
    console.log('---');
    
    mdFiles.forEach(processMarkdownFile);
    
    console.log('---');
    console.log('Processing complete!');
    console.log(`Modified files saved to: ${absoluteOutputPath}`);
}

main();