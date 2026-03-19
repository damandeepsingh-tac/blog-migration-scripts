
const axios = require('axios');

const BASE_URL = 'http://localhost:3000';
const MEDIA_API_ENDPOINT = `${BASE_URL}/api/media`;
const CLOUDFRONT_BASE_URL = 'http://dh04d0ixzuvjt.cloudfront.net';

// const links = [
//     "10-cybersecurity-tips-and-best-practices-for-your-web3-business/1.png",
//     "10-cybersecurity-tips-and-best-practices-for-your-web3-business/2.png",
//     "10-cybersecurity-tips-and-best-practices-for-your-web3-business/3.png",
//     "10-cybersecurity-tips-and-best-practices-for-your-web3-business/cover.png",
//     "10-tips-cryptowallet/1.png",
//     "10-tips-cryptowallet/2.png",
//     "10-tips-cryptowallet/cover.png",
//     "EBC23/1.webp",
//     "EBC23/2.webp",
//     "EBC23/3.webp",
//     "EBC23/cover.png",
//     "a-guide-to-crypto-airdrops/1.png",
//     "a-guide-to-crypto-airdrops/2.png",
//     "a-guide-to-crypto-airdrops/cover.png",
//     "a-guide-toa-anti-money-laundering/1.png",
//     "a-guide-toa-anti-money-laundering/2.png",
//     "a-guide-toa-anti-money-laundering/cover.png",
//     "apeswap-cybercope-case-study/1.png",
//     "apeswap-cybercope-case-study/2.png",
//     "apeswap-cybercope-case-study/cover.png",
//     "apollo-academy-webinar-sustainable-yield-farming/cover.png",
//     "apy-vs-apr-what-are-the-differences/1.png",
//     "apy-vs-apr-what-are-the-differences/2.png",
//     "apy-vs-apr-what-are-the-differences/cover.png",
//     "beginners-guide-to-crypto-invest-in-2022/cover.png",
//     "binance_smart_chain_audits/1.png",
//     "binance_smart_chain_audits/2.png",
//     "binance_smart_chain_audits/3.png",
//     "binance_smart_chain_audits/4.png",
//     "binance_smart_chain_audits/cover.png",
//     "blockchain-expo-2022-amsterdam/cover.png",
//     "bsc-token-audit-a-complete-guide/1.png",
//     "bsc-token-audit-a-complete-guide/cover.png",
//     "bucket/1681984095905-Screenshot 2023-04-20 at 12.48.02 PM.png",
//     "bucket/1681985729175-Screenshot 2023-04-20 at 12.48.02 PM.png",
//     "bucket/1682072005390-test.png",
//     "bucket/1682322864701-inheritance-original (1).png",
//     "bucket/1682587952349-image8.jpg",
//     "bucket/1682591847501-Top Online Courses to Become a Smart Contract Auditor.png",
//     "bucket/1682591871399-image6.jpg",
//     "bucket/1682591900671-image5.png",
//     "bucket/1682591944055-image10.png",
//     "bucket/1682594903429-Top Online Courses to Become a Smart Contract Auditor.png",
//     "bucket/1682594946761-image9.png",
//     "bucket/1682596090817-image1.png",
//     "bucket/1682596138439-image7.jpg",
//     "bucket/1682596175951-image11.png",
//     "bucket/1682596209320-image8.jpg",
//     "bucket/1682596239239-image6.jpg",
//     "bucket/1682596283927-image5.png",
//     "bucket/1682596320767-image10.png",
//     "bucket/1682596361988-image2.png",
//     "bucket/1682596401248-image3.png",
//     "bucket/1683621110708-Blockchain Security Services A Definitive Guide.png",
//     "bucket/1683710366165-Blockchain Security Services A Definitive Guide (1).png",
//     "bucket/1683713432325-Blockchain Security Services A Definitive Guide (1).png",
//     "bucket/1683715063101-Blockchain Security Services A Definitive Guide (2).png",
//     "bucket/1683721156723-Security Audit Reports_ What to Look For.zip",
//     "bucket/1683721167990-image1.png",
//     "bucket/1683721199028-image11.png",
//     "bucket/1683721234522-image6.png",
//     "bucket/1683721581195-security audit reports (1).png",
//     "bucket/1683721661518-image7.png",
//     "bucket/1683721740350-image9.png",
//     "bucket/1683721772936-image3.png",
//     "bucket/1683721785064-image5.png",
//     "bucket/1683721826249-image2.png",
//     "bucket/1683721852415-image9.png",
//     "bucket/1683721859525-image5.png",
//     "bucket/1683721864754-image3.png",
//     "bucket/1683721887722-image4.png",
//     "bucket/1683721897711-image10.png",
//     "bucket/1683721946515-image11.png",
//     "bucket/1683721968329-image1.png",
//     "bucket/1683721977169-image4.png",
//     "bucket/1683810533383-inheritance-original.png",
//     "bucket/1683810557182-inheritance-original.png",
//     "bucket/1684317525484-image4.png",
//     "bucket/1684317629370-image2.png",
//     "bucket/1684317832902-image1.png",
//     "bucket/1684317955119-image3.png",
//     "bucket/1685113287222-image4.png",
//     "bucket/1685113319471-image2.png",
//     "bucket/1685113428208-image5.png",
//     "bucket/1685113488119-image1.png",
//     "bucket/1685113524897-image3.png",
//     "bucket/1685619393425-image1.png",
//     "bucket/1685619470399-image3.jpg",
//     "bucket/1685619565408-image2.png",
//     "bucket/1686051258302-image3.png",
//     "bucket/1686051480823-image1.png",
//     "bucket/1686051648259-image4.png",
//     "bucket/1686052209294-image2.png",
//     "bucket/1686651667466-KYC For Smart Contract Developers_ A Complete Guide.docx.zip",
//     "bucket/1686651806490-image1.png",
//     "bucket/1686651871315-image3.png",
//     "bucket/1686651921590-image2.png",
//     "bucket/1687431128710-image3.png",
//     "bucket/1687431161927-image4.png",
//     "bucket/1687431235099-image2.png",
//     "bucket/1687431299560-image1.png",
//     "bucket/1687862890766-image1.png",
//     "bucket/1687862954076-image4.png",
//     "bucket/1687863030332-image3.png",
//     "bucket/1687863038979-image2.png",
//     "bucket/1688021545675-ctk-logo-ver-white.png",
//     "bucket/1688021561934-ctk-logo-hor-white.png",
//     "bucket/1688021571302-ctk-logo-hor-white.png",
//     "bucket/1688021713478-svgexport-1.png",
//     "bucket/1688021772775-2023-06-29_09h55_56.png",
//     "bucket/1688021802143-2023-06-29_09h56_34.png",
//     "bucket/1688021842232-2023-06-29_09h57_12.png",
//     "bucket/1688021872872-2023-06-29_09h57_46.png",
//     "bucket/1688115673726-image1.png",
//     "bucket/1689159539784-image3.png",
//     "bucket/1689160045999-image2.png",
//     "bucket/1689160082061-image1.png",
//     "bucket/1689160132689-image4.png",
//     "bucket/1689160148588-image6.png",
//     "bucket/1689160168549-image5.png",
//     "bucket/1689931712804-image4.png",
//     "bucket/1689931747898-image3.png",
//     "bucket/1689931774044-image1.png",
//     "bucket/1689931796628-image2.png",
//     "bucket/1690552377683-image5.png",
//     "bucket/1690552479693-image2.png",
//     "bucket/1690552646048-image4.png",
//     "bucket/1690552752657-image1.png",
//     "bucket/1690552802491-image7.png",
//     "bucket/1690552846007-image6.png",
//     "bucket/1690552881945-image3.png",
//     "bucket/1690962539199-image2.png",
//     "bucket/1690962566381-image1.jpg",
//     "bucket/1691581783983-image5.png",
//     "bucket/1691582604281-image4.png",
//     "bucket/1691582630846-image2.png",
//     "bucket/1691582667143-image1.png",
//     "bucket/1691582688709-image3.png",
//     "bucket/1692793221284-image1.png",
//     "bucket/1693897757311-SafetyDetectives  Interview with Thanos Tsavlis.png",
//     "bucket/1694600496619-image3.png",
//     "bucket/1694600691815-image5.png",
//     "bucket/1694600927230-image1.png",
//     "bucket/1694602047611-image4.png",
//     "bucket/1694602142652-image2.png",
//     "bucket/1695280537345-image3.png",
//     "bucket/1695281123216-image1.png",
//     "bucket/1695281140601-image2.png",
//     "bucket/1695281167374-image9.png",
//     "bucket/1695281186856-image8.png",
//     "bucket/1695281220245-image10.png",
//     "bucket/1695281234795-image5.png",
//     "bucket/1695281271459-image6.png",
//     "bucket/1695281290576-image4.png",
//     "bucket/1695281308468-image11.png",
//     "bucket/1695281328148-image7.png",
//     "bucket/1695730217181-image6.png",
//     "bucket/1695730249582-image3.png",
//     "bucket/1695730507389-image7.png",
//     "bucket/1695730559036-image10.png",
//     "bucket/1695730632176-image9.png",
//     "bucket/1695730673324-image1.png",
//     "bucket/1695731747206-image8.png",
//     "bucket/1695731777897-image4.png",
//     "bucket/1695731821162-image2.png",
//     "bucket/1695731848351-image5.png",
//     "bucket/1695732064115-image7.png",
//     "bucket/1697188297350-image2.png",
//     "bucket/1697188375868-image3.png",
//     "bucket/1697188458725-image1.png",
//     "bucket/1697188522617-image4.png",
//     "bucket/1697190229805-Copy of l2 blockchain (2).png",
//     "bucket/1697190296944-Copy of l2 blockchain (2).png",
//     "bucket/1698311327422-image5.png",
//     "bucket/1698311475659-image2.png",
//     "bucket/1698311560667-image1.png",
//     "bucket/1698311613588-image4.png",
//     "bucket/1698311654807-image3.png",
//     "bucket/1698834440176-image1.png",
//     "bucket/1698834642641-image2.png",
//     "bucket/1699974333792-image1.png",
//     "bucket/1700657901463-1.png",
//     "bucket/1700737420602-3.png",
//     "bucket/1700742445895-5.png",
//     "bucket/1700819367631-4.png",
//     "bucket/1701160584908-Copy of Gas Optimization Audit Everything You Need To Know.png",
//     "bucket/1701165316284-2023-11-28_11h55_08.png",
//     "bucket/1701165347653-image9.png",
//     "bucket/1701165368522-image3.png",
//     "bucket/1701165410272-image1.png",
//     "bucket/1701165438220-image6.png",
//     "bucket/1701165465600-image7.png",
//     "bucket/1701165493890-image4.png",
//     "bucket/1701165514705-image2.png",
//     "bucket/1701165521008-image5.png",
//     "bucket/1701165541049-image2.png",
//     "bucket/1701165770595-image8.png",
//     "bucket/1701937353661-excellence.png",
//     "bucket/1703751607356-image6.png",
//     "bucket/1703751704514-image13.png",
//     "bucket/1703751746761-image5.png",
//     "bucket/1703751846212-image4.png",
//     "bucket/1703751894489-image7.png",
//     "bucket/1703751987940-image10.png",
//     "bucket/1703752029818-image9.png",
//     "bucket/1703752086777-image3.png",
//     "bucket/1703752154852-image1.png",
//     "bucket/1703752203603-image11.png",
//     "bucket/1703752292177-image12.png",
//     "bucket/1703752328611-image14.png",
//     "bucket/1703752361487-image2.png",
//     "bucket/1703752432191-image8.png",
//     "bucket/1704873842044-Token2049 (1).png",
//     "bucket/1704873897649-2024-01-10_10h01_29.png",
//     "bucket/1705405970504-image2.png",
//     "bucket/1705406019693-image5.png",
//     "bucket/1705406045969-image3.png",
//     "bucket/1705406076778-image4.png",
//     "bucket/1705406093013-image1.png",
//     "bucket/1705745599993-1.png",
//     "bucket/1705746130145-4.png",
//     "bucket/1705746266198-3.png",
//     "bucket/1705752206933-2.png",
//     "bucket/1705759476524-5.png",
//     "bucket/1705759553854-6.png",
//     "bucket/1706020578787-image3.png",
//     "bucket/1706023389894-image2.png",
//     "bucket/1706023456436-image4.png",
//     "bucket/1706023474924-image2.png",
//     "bucket/1706023508323-image5.png",
//     "bucket/1706023574705-image1.png",
//     "bucket/1706023671855-image6.png",
//     "bucket/1706185629608-Copy of Gas Optimization Audit Everything You Need To Know (1).png",
//     "bucket/1706185650444-10 Best Smart Contract Auditing Companies in 2024.png",
//     "bucket/1706188943120-2024-01-25_15h22_01.png",
//     "bucket/1706188998974-2024-01-25_15h22_01.png",
//     "bucket/1706191385595-image4.png",
//     "bucket/1706192227025-image3.png",
//     "bucket/1706192249613-image5.png",
//     "bucket/1706192368390-image1.png",
//     "bucket/1706192398941-image2.png",
//     "bucket/1706192434752-image6.png",
//     "bucket/1706525232266-What is Wash Trading in Crypto.png",
//     "bucket/1706525927350-image3.png",
//     "bucket/1706525956455-image2.png",
//     "bucket/1706526010312-image1.png",
//     "bucket/1706526031491-image4.png",
//     "bucket/1706958972983-Binance Smart Contract Audit A Complete Guide.png",
//     "bucket/1706959161562-Binance Smart Contract Audit A Complete Guide.png",
//     "bucket/1706968488800-What is an NFT Swap Order Scam and How To Avoid It.png",
//     "bucket/1706970476634-image2.png",
//     "bucket/1706970519408-image3.png",
//     "bucket/1707320926996-Sandwich Attacks in Crypto How To Protect Yourself.png",
//     "bucket/1707321459253-image1.jpg",
//     "bucket/1707424726451-image4.png",
//     "bucket/1707424946264-image3.jpg",
//     "bucket/1707424995456-image2.jpg",
//     "bucket/1707425033436-Sandwich Attacks in Crypto How To Protect Yourself (1).png",
//     "bucket/1707949659000-2.png",
//     "bucket/1707949686090-4.png",
//     "bucket/1707949705133-1.png",
//     "bucket/1707949752151-3.png",
//     "bucket/1708467786558-Top Blockchain Security Companies for Robust Protection.png",
//     "bucket/1708468793384-image6.png",
//     "bucket/1708469875462-image10.png",
//     "bucket/1708469914009-image4.png",
//     "bucket/1708469947205-image2.png",
//     "bucket/1708469984392-image8.png",
//     "bucket/1708470023095-image9.png",
//     "bucket/1708470064228-image3.png",
//     "bucket/1708470099965-image1.png",
//     "bucket/1708470135002-image5.png",
//     "bucket/1708470165259-image11.png",
//     "bucket/1708888966526-image2.png",
//     "bucket/1708889082959-image1.png",
//     "bucket/1708889159969-image3.png",
//     "bucket/1708889260435-image4.png",
//     "bucket/1709386684354-image3.png",
//     "bucket/1709386754455-image2.png",
//     "bucket/1709386980955-image1.png",
//     "bucket/1709387024539-image5.png",
//     "bucket/1709387074405-image4.png",
//     "bucket/1710194897116-image10.png",
//     "bucket/1710195003880-image12.png",
//     "bucket/1710195249749-image3.png",
//     "bucket/1710195338006-image1.png",
//     "bucket/1710195726692-image5.png",
//     "bucket/1710195764426-image2.png",
//     "bucket/1710195818369-image8.png",
//     "bucket/1710195865754-image6.png",
//     "bucket/1710195925843-image11.png",
//     "bucket/1710195966516-image9.png",
//     "bucket/1710196006245-image4.png",
//     "bucket/1710196046979-image7.png",
//     "bucket/1711441479260-What Is an ERC-20 Token And How Can You Create One.zip",
//     "bucket/1711441487145-image2.png",
//     "bucket/1711441510346-image5.png",
//     "bucket/1711441578219-image1.png",
//     "bucket/1711441659430-image4.png",
//     "bucket/1711441985827-image3.png",
//     "bucket/1711442193435-image5.png",
//     "bucket/1711442201516-image2.png",
//     "bucket/1712129858445-image2.jpg",
//     "bucket/1712129931105-image1.jpg",
//     "bucket/1712130033863-image3.jpg",
//     "bucket/1712133547209-1.png",
//     "bucket/1712133555305-2.png",
//     "bucket/1712133565655-3.png",
//     "bucket/1712133621326-1.png",
//     "bucket/1712133627461-2.png",
//     "bucket/1712133634781-3.png",
//     "bucket/1712134062101-1.png",
//     "bucket/1712139676816-2.png",
//     "bucket/1712139694616-3.png",
//     "bucket/1712140355343-1.png",
//     "bucket/1712140367993-2.png",
//     "bucket/1712140407491-3.png",
//     "bucket/1712572295474-1.png",
//     "bucket/1712572542252-Crypto Vulnerability Management Solutions A Quick Guide.png",
//     "bucket/1712572732585-2.png",
//     "bucket/1713872062586-image2.png",
//     "bucket/1713872175611-image1.png",
//     "bucket/1713872309546-image3.png",
//     "bucket/1714551495126-image1.png",
//     "bucket/1714551807132-image2.png",
//     "bucket/1715174101675-image1.png",
//     "bucket/1715179113489-image2.png",
//     "bucket/1716281700987-image1.png",
//     "bucket/1716281716960-image3.png",
//     "bucket/1716281850451-image2.png",
//     "bucket/1716281973494-image1.png",
//     "bucket/1716282064121-image1.png",
//     "bucket/1716282133648-image1.png",
//     "bucket/1716282232081-image1.png",
//     "bucket/1718187058758-image2.png",
//     "bucket/1718187391871-image1.png",
//     "bucket/1718187824380-image3.png",
//     "bucket/1718187991092-image4.png",
//     "bucket/1718188432603-Screenshot 2024-06-12 133148.png",
//     "bucket/1718188515697-Screenshot 2024-06-12 133506.png",
//     "bucket/1719310820710-image3.png",
//     "bucket/1719311011745-image2.png",
//     "bucket/1719311077211-image1.png",
//     "bucket/1720070810596-image2.png",
//     "bucket/1720070872825-image1.png",
//     "bucket/1720070975643-image3.png",
//     "bucket/1721036045429-image1.png",
//     "bucket/1721036104637-image2.png",
//     "bucket/1721036159364-image3.png",
//     "bucket/1721895912129-1.png",
//     "bucket/1721895967946-3.png",
//     "bucket/1721896071199-2.png",
//     "bucket/1723049721443-image2.png",
//     "bucket/1723049951450-Screenshot 2024-08-07 195845.png",
//     "bucket/1723050217686-image1.png",
//     "bucket/1723050401595-Screenshot 2024-08-07 200621.png",
//     "bucket/1723050443876-image5.jpg",
//     "bucket/1723050551418-Screenshot 2024-08-07 200854.png",
//     "bucket/1723050574400-image4.png",
//     "bucket/1723050693665-Screenshot 2024-08-07 201120.png",
//     "bucket/1723050740716-image3.jpg",
//     "bucket/1724931333044-image3.jpg",
//     "bucket/1724931404273-image1.png",
//     "bucket/1724931460923-image2.png",
//     "bucket/1725621601819-image1.jpg",
//     "bucket/1726172152337-image2.jpg",
//     "bucket/1726172384090-image3.jpg",
//     "bucket/1726172527422-image1.jpg",
//     "bucket/1727940488223-image1.jpg",
//     "bucket/1727940539588-image5.png",
//     "bucket/1727940659062-image4.png",
//     "bucket/1727940789860-image6.png",
//     "bucket/1727940924001-image3.png",
//     "bucket/1727940999804-image2.jpg",
//     "bucket/1729687750744-image2.png",
//     "bucket/1729687810901-image3.png",
//     "bucket/1729688028050-image1.jpg",
//     "bucket/1730897339721-image1.jpg",
//     "bucket/1730897387212-image2.png",
//     "bucket/1733407070719-image3.jpg",
//     "bucket/1733407106436-image2.jpg",
//     "bucket/1733407116667-image1.jpg",
//     "bucket/1733407201755-image2.jpg",
//     "bucket/1737545613196-image1.jpg",
//     "bucket/1737545670976-image3.jpg",
//     "bucket/1737545753619-image2.jpg",
//     "bucket/1739183209011-image2.jpg",
//     "bucket/1739183868553-image3.jpg",
//     "bucket/1739184229767-image1.jpg",
//     "bucket/1740750897174-image1.jpg",
//     "bucket/1740752190189-image3.jpg",
//     "bucket/1740752219516-image2.jpg",
//     "bucket/1741721681170-image3.jpg",
//     "bucket/1741722059139-image1.jpg",
//     "bucket/1741722300719-image2.jpg",
//     "bucket/1744191113832-image1.jpg",
//     "bucket/1744191237352-image2.jpg",
//     "bucket/1747752071045-image1.jpg",
//     "bucket/1747766065208-image2.jpg",
//     "bucket/1747769922436-image1.jpg",
//     "bucket/1747770216706-image2.jpg",
//     "bucket/1751988314662-image2.jpg",
//     "bucket/1751988381967-image1.jpg",
//     "bucket/1752433773250-image1.jpg",
//     "bucket/1752433840271-image3.jpg",
//     "bucket/1752433913871-image2.jpg",
//     "bucket/1752433999780-image4.png",
//     "bucket/1752504109791-1752433773250-image1.jpg",
//     "bucket/1764771185308-partnership announcement  (2).jpg",
//     "bucket/1767097880255-DTCC Receives SEC Approval to Tokenize Real-World Assets.jpg",
//     "bucket/1767098126539-Screenshot 2025-12-30 143508.png",
//     "bucket/1767098171860-Screenshot 2025-12-23 193801.png",
//     "bucket/1767098445458-ChatGPT Image 30 Δεκ 2025, 02_40_31 μ.μ..png",
//     "bucket/1767955722333-Copy of DTCC Receives SEC Approval to Tokenize Real-World Assets (4).png",
//     "bucket/1769412351358-blog images.webp",
//     "bucket/1769437930155-KYC.webp",
//     "bucket/1769438080031-AML (1).webp",
//     "coinfest-asia-2022-bali/cover.png",
//     "cryptonized-how-to-launch-a-token-blockchain-security-and-how-to-find-a-scam/cover.png",
//     "cyberscope-and-tangible-store-audit-case-study/1.png",
//     "cyberscope-and-tangible-store-audit-case-study/2.png",
//     "cyberscope-and-tangible-store-audit-case-study/3.png",
//     "cyberscope-and-tangible-store-audit-case-study/cover.png",
//     "cyberscope-and-web23-audit-case-study/1.png",
//     "cyberscope-and-web23-audit-case-study/2.png",
//     "cyberscope-and-web23-audit-case-study/cover.png",
//     "cyberscope-becomes-an-audit-voucher-partner-of-the-polygon-village-program/cover.png",
//     "cyberscope-partners-with-geckoterminal/1.png",
//     "cyberscope-partners-with-geckoterminal/cover.png",
//     "cyberscope-partners-with-techstars-accelerator/1.png",
//     "cyberscope-partners-with-techstars-accelerator/cover.png",
//     "free-smart-contract-audit-tools-for-investors/1.png",
//     "free-smart-contract-audit-tools-for-investors/2.png",
//     "free-smart-contract-audit-tools-for-investors/3.png",
//     "free-smart-contract-audit-tools-for-investors/4.png",
//     "free-smart-contract-audit-tools-for-investors/5.png",
//     "free-smart-contract-audit-tools-for-investors/6.png",
//     "free-smart-contract-audit-tools-for-investors/7.png",
//     "free-smart-contract-audit-tools-for-investors/cover.png",
//     "how-much-does-it-cost-to-audit-a-smart-contract/1.png",
//     "how-much-does-it-cost-to-audit-a-smart-contract/2.png",
//     "how-much-does-it-cost-to-audit-a-smart-contract/cover.png",
//     "how-to-audit-your-dapp-a-step-by-step-guide/1.png",
//     "how-to-audit-your-dapp-a-step-by-step-guide/2.png",
//     "how-to-audit-your-dapp-a-step-by-step-guide/3.png",
//     "how-to-audit-your-dapp-a-step-by-step-guide/4.png",
//     "how-to-audit-your-dapp-a-step-by-step-guide/cover.png",
//     "how-to-create-your-own-bep20-token/1.png",
//     "how-to-create-your-own-bep20-token/2.png",
//     "how-to-create-your-own-bep20-token/cover.png",
//     "how-to-do-a-basic-crypto-security-audit-to-your-smart-contract/1.png",
//     "how-to-do-a-basic-crypto-security-audit-to-your-smart-contract/2.png",
//     "how-to-do-a-basic-crypto-security-audit-to-your-smart-contract/cover.png",
//     "how-to-get-a-pinksale-audit/1.png",
//     "how-to-get-a-pinksale-audit/2.png",
//     "how-to-get-a-pinksale-audit/cover.png",
//     "how-to-get-a-pinksale-kyc/1.png",
//     "how-to-get-a-pinksale-kyc/2.png",
//     "how-to-get-a-pinksale-kyc/cover.png",
//     "how_to_do_a_bsc_rug_pull_check_for_any_contract/1.png",
//     "how_to_do_a_bsc_rug_pull_check_for_any_contract/2.png",
//     "how_to_do_a_bsc_rug_pull_check_for_any_contract/3.png",
//     "how_to_do_a_bsc_rug_pull_check_for_any_contract/4.png",
//     "how_to_do_a_bsc_rug_pull_check_for_any_contract/cover.png",
//     "introducing-cyberscan-contract-tool/1.png",
//     "introducing-cyberscan-contract-tool/cover.png",
//     "introducing-safescan/1.png",
//     "introducing-safescan/cover.png",
//     "origin-protocol-ogn-cyberscope-audit-case-study/1.png",
//     "origin-protocol-ogn-cyberscope-audit-case-study/2.png",
//     "origin-protocol-ogn-cyberscope-audit-case-study/3.png",
//     "origin-protocol-ogn-cyberscope-audit-case-study/cover.png",
//     "quarashi-cybercope-audit-and-consulting-case-study/1.png",
//     "quarashi-cybercope-audit-and-consulting-case-study/2.png",
//     "quarashi-cybercope-audit-and-consulting-case-study/cover.png",
//     "security-in-blockchain-the-landscape-in-2023/1.png",
//     "security-in-blockchain-the-landscape-in-2023/2.png",
//     "security-in-blockchain-the-landscape-in-2023/3.png",
//     "security-in-blockchain-the-landscape-in-2023/4.png",
//     "security-in-blockchain-the-landscape-in-2023/5.png",
//     "security-in-blockchain-the-landscape-in-2023/cover.png",
//     "smart-contract-audit/cover.png",
//     "smart-contract-audits-a-complete-guide/1.png",
//     "smart-contract-audits-a-complete-guide/10.png",
//     "smart-contract-audits-a-complete-guide/11.jpeg",
//     "smart-contract-audits-a-complete-guide/2.png",
//     "smart-contract-audits-a-complete-guide/3.png",
//     "smart-contract-audits-a-complete-guide/4.png",
//     "smart-contract-audits-a-complete-guide/5.png",
//     "smart-contract-audits-a-complete-guide/6.jpeg",
//     "smart-contract-audits-a-complete-guide/7.jpeg",
//     "smart-contract-audits-a-complete-guide/8.jpeg",
//     "smart-contract-audits-a-complete-guide/9.png",
//     "smart-contract-audits-a-complete-guide/cover.png",
//     "sotatek-partnership/cover.png",
//     "test/CRYPTOCURRENCY_-_cryptocurrency_crypto_finance_bitcoin_FTX_-_EW_Free_AdobeStock_407741497.jpg",
//     "thanos-ceo-and-cofounder-of-cyberscope-interviewed-by-bitcourier/cover.png",
//     "the-importance-of-cybersecurity-in-web3-with-thanos/cover.png",
//     "the-most-common-defi-hacks-and-how-to-protect-against-them/1.png",
//     "the-most-common-defi-hacks-and-how-to-protect-against-them/cover.png",
//     "the-top-10-cryptocurrency-hacks-of-all-time/1.png",
//     "the-top-10-cryptocurrency-hacks-of-all-time/cover.png",
//     "the-top-10-smart-contract-security-tools/1.png",
//     "the-top-10-smart-contract-security-tools/10.png",
//     "the-top-10-smart-contract-security-tools/2.png",
//     "the-top-10-smart-contract-security-tools/3.png",
//     "the-top-10-smart-contract-security-tools/4.png",
//     "the-top-10-smart-contract-security-tools/5.png",
//     "the-top-10-smart-contract-security-tools/6.png",
//     "the-top-10-smart-contract-security-tools/7.png",
//     "the-top-10-smart-contract-security-tools/8.png",
//     "the-top-10-smart-contract-security-tools/9.png",
//     "the-top-10-smart-contract-security-tools/cover.png",
//     "victim-of-a-crypto-scam-see-how-you-can-recover-your-funds/1.png",
//     "victim-of-a-crypto-scam-see-how-you-can-recover-your-funds/2.jpeg",
//     "victim-of-a-crypto-scam-see-how-you-can-recover-your-funds/cover.png",
//     "web3-penetration-testing-a-deep-dive/1.png",
//     "web3-penetration-testing-a-deep-dive/2.png",
//     "web3-penetration-testing-a-deep-dive/3.png",
//     "web3-penetration-testing-a-deep-dive/4.png",
//     "web3-penetration-testing-a-deep-dive/5.png",
//     "web3-penetration-testing-a-deep-dive/cover.png",
//     "what-are-algorithmic-stablecoins/1.jpg",
//     "what-are-algorithmic-stablecoins/2l.jpg",
//     "what-are-algorithmic-stablecoins/cover.png",
//     "what-are-layer-1-and-layer-2-in-blockchains/1.png",
//     "what-are-layer-1-and-layer-2-in-blockchains/2.png",
//     "what-are-layer-1-and-layer-2-in-blockchains/cover.png",
//     "what-are-rug-pulls-and-how-you-can-avoid-getting-scammed/1.png",
//     "what-are-rug-pulls-and-how-you-can-avoid-getting-scammed/2.png",
//     "what-are-rug-pulls-and-how-you-can-avoid-getting-scammed/cover.png",
//     "what-are-sybil-attacks-on-the-blockchain/1.jpeg",
//     "what-are-sybil-attacks-on-the-blockchain/cover.png",
//     "what-is-a-crypto-bridge/1.png",
//     "what-is-a-crypto-bridge/cover.png",
//     "what-is-a-dao-and-how-to-create-one/cover.png",
//     "what-is-a-flash-loan-in-deFi/1.png",
//     "what-is-a-flash-loan-in-deFi/2.png",
//     "what-is-a-flash-loan-in-deFi/cover.png",
//     "what-is-a-honeypot/1.png",
//     "what-is-a-honeypot/2.png",
//     "what-is-a-honeypot/3.png",
//     "what-is-a-honeypot/cover.png",
//     "what-is-an-email-spoof-and-how-to-spot-one/1.png",
//     "what-is-an-email-spoof-and-how-to-spot-one/cover.png",
//     "what-is-an-nft-what-are-the-5-most-expensive-nfts-ever-sold/1.png",
//     "what-is-an-nft-what-are-the-5-most-expensive-nfts-ever-sold/2.png",
//     "what-is-an-nft-what-are-the-5-most-expensive-nfts-ever-sold/3.png",
//     "what-is-an-nft-what-are-the-5-most-expensive-nfts-ever-sold/4.png",
//     "what-is-an-nft-what-are-the-5-most-expensive-nfts-ever-sold/5.png",
//     "what-is-an-nft-what-are-the-5-most-expensive-nfts-ever-sold/cover.png",
//     "what-is-dogechain-a-beginners-guide/1.png",
//     "what-is-dogechain-a-beginners-guide/2.png",
//     "what-is-dogechain-a-beginners-guide/cover.png",
//     "what-is-gamefi-and-how-can-you-earn-while-playing/1.png",
//     "what-is-gamefi-and-how-can-you-earn-while-playing/2.png",
//     "what-is-gamefi-and-how-can-you-earn-while-playing/cover.png",
//     "what-is-phishing-in-crypto-and-how-you-can-avoid-it/1.png",
//     "what-is-phishing-in-crypto-and-how-you-can-avoid-it/cover.png",
//     "zero-knowledge-proof-everything-you-need-to-know/1.png",
//     "zero-knowledge-proof-everything-you-need-to-know/2.png",
//     "zero-knowledge-proof-everything-you-need-to-know/3.png",
//     "zero-knowledge-proof-everything-you-need-to-know/4.png",
//     "zero-knowledge-proof-everything-you-need-to-know/cover.png"
// ];

const BATCH_SIZE = 3;
const REQUEST_DELAY = 1000;
const MAX_RETRIES = 3;
const RATE_LIMIT_THRESHOLD = 10;
const RATE_LIMIT_COOLDOWN = 5000;

let requestCount = 0;
let lastRateLimitTime = 0;
let isRateLimited = false;

async function handleRateLimit() {
    const now = Date.now();
    
    if (isRateLimited && (now - lastRateLimitTime) > RATE_LIMIT_COOLDOWN) {
        isRateLimited = false;
        requestCount = 0;
        console.log('Rate limit cooldown ended');
    }
    
    if (isRateLimited) {
        const waitTime = RATE_LIMIT_COOLDOWN - (now - lastRateLimitTime);
        if (waitTime > 0) {
            console.log(`Rate limited. Waiting ${waitTime}ms...`);
            await new Promise(resolve => setTimeout(resolve, waitTime));
            return handleRateLimit();
        }
    }
    
    requestCount++;
    
    if (requestCount >= RATE_LIMIT_THRESHOLD) {
        const throttleDelay = REQUEST_DELAY * 2;
        console.log(`Hit ${RATE_LIMIT_THRESHOLD} requests. Pausing ${throttleDelay}ms...`);
        await new Promise(resolve => setTimeout(resolve, throttleDelay));
        requestCount = 0;
    }
    
    const jitter = Math.random() * 200;
    await new Promise(resolve => setTimeout(resolve, REQUEST_DELAY + jitter));
}

function constructMediaObject(link) {
    if (!link || typeof link !== 'string') {
        throw new Error('Invalid link');
    }

    const firstSlashIndex = link.indexOf('/');
    if (firstSlashIndex === -1) {
        throw new Error(`Invalid format: ${link}`);
    }

    const prefix = link.substring(0, firstSlashIndex);
    const filename = link.substring(firstSlashIndex + 1);
    const cleanFilename = filename.split('?')[0].split('#')[0];
    
    return {
        alt: cleanFilename,
        filename: `${prefix}#${cleanFilename}`,
        prefix: prefix,
        url: `${CLOUDFRONT_BASE_URL}/${link}`,
        mimeType: getMimeType(cleanFilename),
        size: null,
        uploadedAt: new Date().toISOString()
    };
}

const MIME_TYPES = new Map([
    ['png', 'image/png'],
    ['jpg', 'image/jpeg'],
    ['jpeg', 'image/jpeg'],
    ['gif', 'image/gif'],
    ['svg', 'image/svg+xml'],
    ['webp', 'image/webp'],
    ['pdf', 'application/pdf'],
    ['doc', 'application/msword'],
    ['docx', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
    ['txt', 'text/plain'],
    ['mp4', 'video/mp4'],
    ['mp3', 'audio/mpeg'],
    ['json', 'application/json'],
    ['xml', 'application/xml'],
    ['zip', 'application/zip']
]);

function getMimeType(filename) {
    if (!filename || !filename.includes('.')) {
        return 'application/octet-stream';
    }
    
    const extension = filename.split('.').pop().toLowerCase();
    return MIME_TYPES.get(extension) || 'application/octet-stream';
}

async function createMediaEntry(mediaData, retryCount = 0) {
    try {
        await handleRateLimit();
        
        console.log(`[${retryCount > 0 ? `Retry ${retryCount}` : 'Attempt'}] Creating media entry for: ${mediaData.filename}`);
        
        const response = await axios.post(MEDIA_API_ENDPOINT, mediaData, {
            timeout: 30000,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'User-Agent': 'Media-Processor/1.0'
            }
        });
        
        requestCount = Math.max(0, requestCount - 1);
        
        if (response.status >= 200 && response.status < 300) {
            console.log(`Success: Media entry created for ${mediaData.filename}`);
            return {
                success: true,
                data: response.data,
                status: response.status
            };
        } else {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
    } catch (error) {
        if (error.response?.status === 429) {
            console.log(`Rate limit hit for ${mediaData.filename}`);
            isRateLimited = true;
            lastRateLimitTime = Date.now();
            
            const retryAfter = error.response.headers['retry-after'] || RATE_LIMIT_COOLDOWN / 1000;
            const waitTime = parseInt(retryAfter) * 1000;
            
            console.log(`Rate limited. Waiting ${waitTime}ms...`);
            await new Promise(resolve => setTimeout(resolve, waitTime));
            
            return createMediaEntry(mediaData, retryCount + 1);
        }
        
        const shouldRetry = retryCount < MAX_RETRIES && (
            error.code === 'ECONNRESET' ||
            error.code === 'ETIMEDOUT' ||
            error.code === 'ECONNABORTED' ||
            error.response?.status >= 500 ||
            error.response?.status === 408 ||
            error.response?.status === 429
        );

        if (shouldRetry) {
            const baseDelay = Math.pow(2, retryCount) * 2000;
            const jitter = Math.random() * 1000;
            const delay = baseDelay + jitter;
            
            console.log(`Retrying in ${Math.round(delay)}ms... (${retryCount + 1}/${MAX_RETRIES})`);
            await new Promise(resolve => setTimeout(resolve, delay));
            return createMediaEntry(mediaData, retryCount + 1);
        }

        const errorDetails = {
            filename: mediaData.filename,
            error: error.message,
            status: error.response?.status,
            statusText: error.response?.statusText,
            data: error.response?.data,
            code: error.code
        };
        
        console.error(`Error creating media entry:`, errorDetails);
        return {
            success: false,
            error: errorDetails,
            filename: mediaData.filename
        };
    }
}

async function processBatch(batchLinks, batchIndex, totalBatches) {
    console.log(`\nProcessing batch ${batchIndex + 1}/${totalBatches} (${batchLinks.length} items)`);
    
    const batchResults = [];
    for (const link of batchLinks) {
        try {
            const mediaData = constructMediaObject(link);
            console.dir(mediaData, { depth: null, compact: true });
            
            const result = await createMediaEntry(mediaData);
            batchResults.push({
                link,
                success: result.success,
                data: result.success ? result.data : null,
                error: result.error
            });
            
            console.log(`Progress: ${batchResults.length}/${batchLinks.length} in current batch`);
            
        } catch (error) {
            console.error(`Failed to process ${link}:`, error.message);
            batchResults.push({
                link,
                success: false,
                error: error.message
            });
        }
    }
    
    return batchResults;
}

async function processAllLinks() {
    console.log(`Starting to process ${links.length} media links`);
    console.log('=' . repeat(70));
    console.log(`Configuration:
  - Batch Size: ${BATCH_SIZE}
  - Request Delay: ${REQUEST_DELAY}ms
  - Max Retries: ${MAX_RETRIES}
  - Rate Limit Threshold: ${RATE_LIMIT_THRESHOLD}
`);
    console.log('=' . repeat(70));
    
    const batches = [];
    for (let i = 0; i < links.length; i += BATCH_SIZE) {
        batches.push(links.slice(i, i + BATCH_SIZE));
    }
    
    const allResults = [];
    const startTime = Date.now();
    
    for (let i = 0; i < batches.length; i++) {
        const batchResults = await processBatch(batches[i], i, batches.length);
        allResults.push(...batchResults);
        
        const processedSoFar = allResults.length;
        const successSoFar = allResults.filter(r => r.success).length;
        console.log(`\nBatch ${i + 1}/${batches.length} complete. Overall: ${processedSoFar}/${links.length} (${Math.round(processedSoFar/links.length*100)}%)`);
        
        if (i < batches.length - 1) {
            const batchDelay = REQUEST_DELAY * 2;
            console.log(`Waiting ${batchDelay}ms before next batch...`);
            await new Promise(resolve => setTimeout(resolve, batchDelay));
        }
    }
    
    const totalTime = (Date.now() - startTime) / 1000;
    
    console.log('\n' + '=' . repeat(70));
    console.log('PROCESSING COMPLETE');
    console.log('=' . repeat(70));
    console.log(`Total time: ${totalTime.toFixed(2)} seconds`);
    console.log(`Total processed: ${allResults.length}/${links.length}`);
    console.log(`Success: ${allResults.filter(r => r.success).length}`);
    console.log(`Failed: ${allResults.filter(r => !r.success).length}`);
    
    const failed = allResults.filter(r => !r.success);
    if (failed.length > 0) {
        console.log('\nFailed entries:');
        
        const errorsByType = {};
        failed.forEach(entry => {
            const errorType = entry.error?.status || entry.error?.code || 'UNKNOWN';
            if (!errorsByType[errorType]) {
                errorsByType[errorType] = [];
            }
            errorsByType[errorType].push(entry.link);
        });
        
        Object.entries(errorsByType).forEach(([errorType, links]) => {
            console.log(`\n  ${errorType} (${links.length}):`);
            links.slice(0, 5).forEach(link => console.log(`    - ${link}`));
            if (links.length > 5) {
                console.log(`    ... and ${links.length - 5} more`);
            }
        });
        
        if (typeof require !== 'undefined' && require.main) {
            const fs = require('fs');
            const failedFile = `failed-entries-${Date.now()}.json`;
            fs.writeFileSync(failedFile, JSON.stringify(failed, null, 2));
            console.log(`\nFailed entries saved to: ${failedFile}`);
        }
    }
    
    return allResults;
}

function setupGracefulShutdown() {
    if (typeof process !== 'undefined') {
        let isShuttingDown = false;
        
        const shutdown = async (signal) => {
            if (isShuttingDown) return;
            isShuttingDown = true;
            
            console.log(`\nReceived ${signal}. Shutting down gracefully...`);
            console.log(`Processed ${requestCount} requests in current batch`);
            
            setTimeout(() => {
                console.log('Forced exit due to timeout');
                process.exit(1);
            }, 10000);
        };
        
        process.on('SIGINT', () => shutdown('SIGINT'));
        process.on('SIGTERM', () => shutdown('SIGTERM'));
    }
}

if (require.main === module) {
    setupGracefulShutdown();
    
    processAllLinks()
        .then(() => {
            console.log('\nAll media entries processed');
            process.exit(0);
        })
        .catch(error => {
            console.error('\nFatal error:', error);
            process.exit(1);
        });
}

module.exports = {
    processAllLinks,
    constructMediaObject,
    createMediaEntry,
    handleRateLimit
};