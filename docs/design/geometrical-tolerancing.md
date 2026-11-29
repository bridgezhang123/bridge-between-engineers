# 设计见解：几何公差入门

!!! abstract

    - 回顾几何公差的国家标准及相应的术语。
    - 案例解析：垂直度公差的应用-以密封堵头举例，定义、加工实现、验收规范的综合考量。
    - 对几何公差设计的讨论。

!!! tip

    - 几何公差相对尺寸公差更难理解一些，现实中也应用偏少，但它也很重要。尺寸公差是基础，详情参考作者整理的文章[设计见解：线性尺寸公差入门](https://www.bridgezhang.com/design/tolerances-on-linear-sizes/)。
    - 任意几何公差都涉及到公差的定义、取值及其检验；其次，同一几何公差可能都有多种表现形式(比如：GB/T 1182-2018，17.11 垂直度公差部分，定义了5种垂直度的表现形式)，本文不想也不可能都讲清楚。
    - <mark>本文意在强调几何公差的相关标准的初步理解，并辅以案例，抛砖引玉，希望对同行有所帮助</mark>。
    - 本文无意替代相应国标或是ISO标准，仅部分引用其经典术语，用于更准确、清晰的交流设计意图。

## 1. 标准引用

- GB/T 1182-2018，产品几何技术规范（GPS）几何公差 形状、方向、位置和跳动公差标注。
    - 修改采用 ISO 1101:2017（MOD），于 2019 年 4 月 1 日实施。
    - 本文所述术语及标注规则均以 GB/T 1182-2018 为主要依据；基准与基准体系另见 GB/T 17851。
- GB/T 1184-1996，形状和位置公差 未注公差值
    - eqv ISO 2768-2:1989
    - 既给出未注公差值，附录也给出<mark>图样上注出公差值的规定</mark>。
- GB/T 1958-2017，产品几何技术规范（GPS） 几何公差 检测与验证
    - 现行国标；未采标国际标准，[全国标准信息公共服务平台](https://std.samr.gov.cn/)可自由下载。

## 2. 几何公差的基本术语

- **要素/feature**：要素是工件上的特定部分，例如点要素、线要素或面要素；这些要素可以是<mark>组成要素(如圆柱体的表面)</mark>也可以是<mark>导出要素(如中心线或中心面)</mark>，见GB/Z 24637.1。（GB/T 1182-2018，4.3）。作者注：几何公差标注应明确它控制的是哪个要素。
- **公差带/tolerance zone**：由一个或两个理想的几何线要素或面要素所限定的、由一个或多个线性尺寸表示公差值的区域。应用于要素的几何公差定义了公差带，该公差带是相对于参照要素构建的。该被测要素应限定在公差带范围之内。注：本标准的图中给出的所有尺寸单位均为毫米。（GB/T 1182-2018，3.1、4.2）。
- **基准/datum**：从实际基准要素建立的理想参考，用于确定被测要素的方向或位置。按功能需要，可由一个或多个基准构成基准体系；具体建立规则见 GB/T 17851。(此段非国标原文，为作者的个人总结)
- **理论正确尺寸/theoretically exact dimension（TED）**：在GPS 操作中用于定义要素理论正确几何形状、范围、位置与方向的线性或角度尺寸；术语"理论正确尺寸"在本标准中缩写为TED。TED 不应包含公差。应使用方框将其封闭(见图 64 与图 65 中示例)（GB/T 1182-2018，3.7、10）。国标截图如下图所示。

<figure markdown="span">
    ![Linear-TED-Annotation](../images/docs_design/geometrical-tolerancing_Linear-TED-Annotation.jpg){ width="720" }
    <figcaption>Linear-TED-Annotation</figcaption>
</figure>

## 3. 几何公差符号

- 下表按 GB/T 1182-2018 表 1 的四类典型特征整理，仅包括常见的几何公差，详情参考国标。表中的“需基准”是对标准表 1 的归纳；具体标注仍应按功能选择基准。
- 同心度和同轴度符号相同，但控制对象不同：前者针对中心点，后者针对中心线。符号含义及具体标注示例见 GB/T 1182-2018 表 1 和第 17 章。

| 类别 | 特征 | 符号示意 | 需基准 |
| --- | --- | --- | --- |
| 形状 Form | 直线度 Straightness | `—` | 否 |
| 形状 Form | 平面度 Flatness | `▱` | 否 |
| 形状 Form | 圆度 Roundness | `○` | 否 |
| 形状 Form | 圆柱度 Cylindricity | `⌭` | 否 |
| 方向 Orientation | 平行度 Parallelism | `∥` | 是 |
| 方向 Orientation | 垂直度 Perpendicularity | `⊥` | 是 |
| 方向 Orientation | 倾斜度 Angularity | `∠` | 是 |
| 位置 Location | 位置度 Position | `⌖` | 是 |
| 位置 Location | 同心度 Concentricity（中心点） | `◎` | 是 |
| 位置 Location | 同轴度 Coaxiality（中心线） | `◎` | 是 |
| 位置 Location | 对称度 Symmetry | `≡` | 是 |
| 跳动 Run-out | 圆跳动 Circular run-out | `↗` | 是 |
| 跳动 Run-out | 全跳动 Total run-out | `↗↗` | 是 |

## 4. 案例解析：垂直度的应用

### 4.1. 功能背景与标准引用

> 以一密封堵头为案例，说明垂直度的一个典型应用

- 密封堵头如下图所示，示意图片来自作者整理的文章[设计见解：常见结构特征的相关标准赏析](https://www.bridgezhang.com/design/standards-of-common-structural-features/#2)。图中标注暂不完整，完整标注和具体分析见下文。

<figure markdown="span">
    ![External-Thread-Relief-Groove-Incorrect-Dimensioning-Example](../images/docs_design/standards-of-common-structural-features_External-Thread-Relief-Groove-Incorrect-Dimensioning-Example.JPG){ width="720" }
    <figcaption>External-Thread-Relief-Groove-Incorrect-Dimensioning-Example</figcaption>
</figure>

- 功能背景：密封堵头的外螺纹拧入平台零件(如水下舱体的端盖)的螺纹孔，密封堵头的外螺纹相对于堵头的密封面有垂直度的要求，如果垂直度不达标(是过于倾斜的)将使密封面不能紧密贴合，而导致密封失效。

> GB/T 1182-2018

- 17.11.4部分 相对于基准面的中心线垂直度公差，如下原文描述：
图 134 中，圆柱面的提取(实际)中心线应限定在直径等于φ0.01、垂直于基准平面A的圆柱面内。若公差值前加注符号φ ，则由图 134 的规范所定义的公差带为直径等于公差值φt，轴线垂直于基准平面的圆柱面所限定的区域，见图 135。国标截图如下图所示。

<figure markdown="span">
    ![Perpendicularity-Annotation-And-Definition-Form-4](../images/docs_design/geometrical-tolerancing_Perpendicularity-Annotation-And-Definition-Form-4.jpg){ width="720" }
    <figcaption>Perpendicularity-Annotation-And-Definition-Form-4</figcaption>
</figure>

- 上述垂直度形式与本案例相适配；值得注意的是，垂直度有很多形式，比如还有“17.11.5部分 相对于基准直线的平面垂直度公差”等等，此处不展开。

> GB/T 1184-1996

- 5.2.2 垂直度部分，给出了垂直度的未注公差值。国标截图如下图所示。注：取值时，取形成直角的两边中较长的一边作为基准，较短的一边作为被测要素。

<figure markdown="span">
    ![Perpendicularity-General-Tolerance-Values](../images/docs_design/geometrical-tolerancing_Perpendicularity-General-Tolerance-Values.jpg){ width="720" }
    <figcaption>Perpendicularity-General-Tolerance-Values</figcaption>
</figure>

- 附录，表B3，给出了注出公差值(平行度、垂直度、倾斜度)的数值。国标截图如下图所示(仅包含本例所需的分段，并非整个表格)。

<figure markdown="span">
    ![Perpendicularity-Specified-Tolerance-Values](../images/docs_design/geometrical-tolerancing_Perpendicularity-Specified-Tolerance-Values.jpg){ width="720" }
    <figcaption>Perpendicularity-Specified-Tolerance-Values</figcaption>
</figure>

- 垂直度注出公差值主参数(L,d(D))定义，国标截图如下图所示。

<figure markdown="span">
    ![Perpendicularity-Specified-Tolerance-Principal-Parameter-Definition](../images/docs_design/geometrical-tolerancing_Perpendicularity-Specified-Tolerance-Principal-Parameter-Definition.jpg){ width="720" }
    <figcaption>Perpendicularity-Specified-Tolerance-Principal-Parameter-Definition</figcaption>
</figure>

> GB/T 1958-2017

- 附录B，表B.2 典型方向误差和位置误差的检验操作示例，下图为垂直度部分国标截图(局部)。

<figure markdown="span">
    ![Perpendicularity-Error-National-Standard-Inspection-Definition](../images/docs_design/geometrical-tolerancing_Perpendicularity-Error-National-Standard-Inspection-Definition.jpg){ width="720" }
    <figcaption>Perpendicularity-Error-National-Standard-Inspection-Definition</figcaption>
</figure>

- 作者注：该标准更多倾向于严格的（数学）定义，不是作业指导书。操作（提取→拟合→构建→组合→带“垂直于 A”约束的最小区域拟合）是误差值的唯一确定方法；手算和一般仪器通常难以复现，通常需三坐标测量机或配备定向评定软件的专用设备。

### 4.2. 设计要点

> 垂直度的取值

- 普通机加工的线性尺寸公差一般可达到 IT7~IT8 级，详情参考作者整理的文章[设计见解：线性尺寸公差入门](https://www.bridgezhang.com/design/tolerances-on-linear-sizes/)。注出几何公差常取 6~7 级；细长、跨距大等工艺不利时，可放宽 1~2 级至 8~9 级。本例选择公差等级 8 级。
- 对比垂直度的未注公差值，本例中，即使取未注公差值最严格的 H 级，也比注出的垂直度公差值约宽松 8 倍。全部标注完成后如下图所示。

<figure markdown="span">
    ![External-Thread-Relief-Groove-Correct-Dimensioning-Example](../images/docs_design/standards-of-common-structural-features_External-Thread-Relief-Groove-Correct-Dimensioning-Example.png){ width="720" }
    <figcaption>External-Thread-Relief-Groove-Correct-Dimensioning-Example</figcaption>
</figure>

> 加工时如何考量此垂直度，过程如下：

- 先车外螺纹大径及退刀槽，如下图所示（左为车外螺纹大径，右为车退刀槽）。示意图片和外螺纹加工过程均来自[该加工视频](https://www.bilibili.com/video/BV1Ng411971k/?spm_id_from=333.337.search-card.all.click&vd_source=265ffb55f3662d7284d2ecfd914f09a1)。车退刀槽时会同步车出密封端面；在后续车外螺纹等工序中，应共用一次装夹。堵头的退刀槽结构参考作者整理的文章[设计见解：常见结构特征的相关标准赏析](https://www.bridgezhang.com/design/standards-of-common-structural-features/#2)。

<figure markdown="span">
    ![Turning-External-Thread-Major-Diameter-And-Groove](../images/docs_design/geometrical-tolerancing_Turning-External-Thread-Major-Diameter-And-Groove.jpg){ width="720" }
    <figcaption>Turning-External-Thread-Major-Diameter-And-Groove</figcaption>
</figure>

- 千分表打表测外螺纹大径的跳动值，如下图所示，示意图片来自[千分表测量视频](https://www.bilibili.com/video/BV1GV41127mt/?spm_id_from=333.337.search-card.all.click&vd_source=265ffb55f3662d7284d2ecfd914f09a1)。该图片与加工螺纹的视频并非同一出处，仅用于过程示意。

    - 注：外螺纹车出后，千分表可能无法准确触及外螺纹大径，因此应在成形前测量跳动，以此作为过程参考，并允许出现一定加工误差；成品仍需按规定进行验收。
    - 图中正在测量的是靠近端面的跳动值，将千分表探头移动到红色箭头处即可测量靠近螺纹顶端的跳动值。
    - <mark>读数判据</mark>：千分表从靠近端面移动到靠近螺纹顶端，轴向移动读数差应 ≤ 0.025 mm（≈公差带直径 φt，最直观），即千分表指针最大变化25格。注：此处为用平面量法验圆柱公差带，单向"轴向移动读数差 ≤ 0.025"只能作过程近似；严格些应写：在相互垂直的两个轴向方位各测径向读数差 Δx、Δy，判√(Δx²+Δy²) ≤ 0.025 × L′/L（L′ 为实际测量跨距）。

<figure markdown="span">
    ![Dial-Test-Indicator-Runout-Measurement](../images/docs_design/geometrical-tolerancing_Dial-Test-Indicator-Runout-Measurement.jpg){ width="720" }
    <figcaption>Dial-Test-Indicator-Runout-Measurement</figcaption>
</figure>

- 更换对应螺纹车刀，车外螺纹，如下图所示。

<figure markdown="span">
    ![Turning-External-Thread](../images/docs_design/geometrical-tolerancing_Turning-External-Thread.jpg){ width="720" }
    <figcaption>Turning-External-Thread</figcaption>
</figure>

- 后续的车密封凹槽和切断堵头尾部使零件脱落棒料等工序，此处省略。

加工要点：密封面与螺纹一次装夹加工，避免二次装夹导致的几何误差。

> 如何验收此垂直度

GB/T 1958-2017，表B.2 典型方向误差和位置误差的检验操作示例，在出现严重争议时，可按此标准由三坐标测量机加以评定；绝大部分时候都无需使用。

堵头加工完毕后，螺纹为非连续面，其轴线垂直度难以直接测量，可改用针对功能的验收方式。

- 端盖上的对应螺纹孔同样存在轴线相对端盖密封面的垂直度误差。图样上两件各注 ⊥ φ0.025（GB/T 1184-1996 表 B3，8 级，>10~16 mm 段），装配时两误差最坏同向叠加，故共同导致的合计公差带直径为 φt = 0.050 mm。功能验收按此合计值换算，无需再对两件逐件分配、也无需逐件测量几何误差——这正是"由定量过渡到针对功能验收"的意义。装配效果如下图所示。

<figure markdown="span">
    ![Plug-And-End-Cover-Assembly-Schematic](../images/docs_design/geometrical-tolerancing_Plug-And-End-Cover-Assembly-Schematic.jpg){ width="720" }
    <figcaption>Plug-And-End-Cover-Assembly-Schematic</figcaption>
</figure>

- 塞尺厚度的确定：按 GB/T 1182-2018 第 17.11.4 条图 134/135，公差带为垂直于基准平面、直径 φt 的圆柱。设螺纹顶端至密封面长度 L = 15 mm、密封面边缘直径 D = 30 mm，则tanθ = φt/L，tanθ = δ/(D/2)，两式联立、不解算 θ，得单侧最大贴合间隙δ = D·φt/(2L) = 30 × 0.050 / (2 × 15) = 0.050 mm。
- GB/T 22523-2008《塞尺》中 0.02~0.10 mm 段片厚级差为 0.01 mm，0.05 mm 为标准片厚，与 δ 同值，直接命中。<mark>判据：</mark>按规定的拧紧力矩将堵头拧入端盖螺纹孔后，0.05 mm 塞尺沿密封面周圈不得塞入。塞尺插入缝隙的示例图片来自[相关视频](https://www.bilibili.com/video/BV1gq91Y9Enh/?spm_id_from=333.337.search-card.all.click&vd_source=265ffb55f3662d7284d2ecfd914f09a1)。注：此处塞尺只判通止，不给读数。

<figure markdown="span">
    ![Feeler-Gauge-Gap-Inspection-Example](../images/docs_design/geometrical-tolerancing_Feeler-Gauge-Gap-Inspection-Example.png){ width="720" }
    <figcaption>Feeler-Gauge-Gap-Inspection-Example</figcaption>
</figure>

## 5. 小结

- **从功能出发**：先明确零件如何定位、装配、运动或密封，再确定需要控制的几何特征。不要为了“看起来精确”而对所有要素加严公差。
- **确定被测要素和基准**：标注应清楚指出被测要素，并选择能代表装配或功能关系的基准体系。
- **同时考虑制造与检验**：公差设计应在功能、制造成本和可检验性之间平衡。对加工商或检验人员不熟悉的修饰符、复合要求，应提供足够清楚的图样和技术沟通。
- **避免过度约束**：尺寸公差、几何公差、基准和装配约束应相互协调；重复或冲突的要求可能造成不必要的制造困难。

## 6. 边界与风险

!!! warning

    - 几何公差的选择取决于功能、材料(弹性模量、加工变形等等)、加工工艺、装配关系与检验方法。<mark>文中示例数值不能直接套用于实际产品，也没有任何其余性能的保证</mark>。
    - 若仅标注几何公差，而未注明所依据的国标代号及加工、检验、验收规范，可能导致与加工方的争议，也可能使几何公差标注沦为形式上的“心理安慰”。
