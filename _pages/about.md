---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<span class='anchor' id='about-me'></span>

<section class="about-intro" aria-label="About me" markdown="1">
I am a first-year Ph.D. student in Artificial Intelligence at <i class="fas fa-university"></i> **The Hong Kong University of Science and Technology (HKUST)**, advised by <a href="https://siruihan2024.github.io/" class="link-accent">Prof. Sirui Han</a> and <a href="https://hkustprovost.hkust.edu.hk/" class="link-accent">Prof. Yike Guo</a>. Previously, I was a research intern at the <a href="https://github.com/PKU-HMI-Lab" class="link-accent">**HMI Lab**</a>, <i class="fas fa-university"></i> **Peking University**, and the <i class="fas fa-flask"></i> **Beijing Academy of Artificial Intelligence (BAAI)**, supervised by <a href="https://scholar.google.com/citations?user=voqw10cAAAAJ&hl=zh-CN&authuser=1" class="link-accent">Prof. Shanghang Zhang</a>. I also interned at the <a href="https://iiis.tsinghua.edu.cn/kxyj/ktzjs/sjyjqrsys_VAR_.htm" class="link-accent">**EVAR Lab**</a>, <i class="fas fa-university"></i> **IIIS, Tsinghua University**, under the supervision of <a href="https://yang-gao.weebly.com/" class="link-accent">Prof. Yang Gao</a>. I received my B.Eng. degree from the **Electronic Information School**, <i class="fas fa-university"></i> **Wuhan University**.

Feel free to reach out if you'd like to discuss research or explore potential collaboration!

My research focuses on **embodied intelligence and robot learning**, with an emphasis on dexterous and mobile manipulation. I am particularly interested in leveraging human demonstrations to enable scalable and generalizable robot skill learning.
{: .research-focus}
</section>

<span class='anchor' id='news'></span>
## <i class="fas fa-fire"></i> News

<ol class="news-list" role="list">
  <li>
    <time datetime="2026-09">2026.09</time>
    <span><a href="https://dexroam.github.io/">DexRoam</a> is accepted by <strong>CoRL 2026!</strong></span>
  </li>
  <li>
    <time datetime="2026-07">2026.07</time>
    <span><a href="https://twinrl.github.io/">TwinRL</a> is accepted by <strong>ACM MM 2026!</strong></span>
  </li>
  <li>
    <time datetime="2026-06">2026.06</time>
    <span><a href="https://stag-vio.github.io/">STAG-VIO</a> is accepted by <strong>IROS 2026!</strong></span>
  </li>
  <li>
    <time datetime="2026-02">2026.02</time>
    <span><a href="https://motiontrans.github.io/">MotionTrans</a> is accepted by <strong>ICRA 2026!</strong></span>
  </li>
</ol>

<span class='anchor' id='experience'></span>
## <i class="fas fa-graduation-cap"></i> Experience

<div class="horizontal-timeline-wrap">
  <div class="horizontal-timeline">
    <div class="timeline-item floating-card">
      <div class="timeline-date">2022.9 - 2026.6</div>
      <div class="timeline-dot"></div>
      <div class="timeline-card">
        <div class="timeline-top">
          <div class="timeline-head">
            <div class="timeline-logo-row">
              <img src="/images/logo/WHU_LOGO.png" alt="Wuhan University logo" class="timeline-logo">
            </div>
            <div class="timeline-head-text">
              <h3><i class="fas fa-university"></i> Electronic Information School, Wuhan University</h3>
              <div class="timeline-role">Undergraduate Student</div>
            </div>
          </div>
        </div>
        <div class="timeline-bottom">
          <p>Major in Electronic Information Engineering. GPA: 3.95/4.00. Ranked in the top 1.5%.</p>
        </div>
      </div>
    </div>

    <div class="timeline-item floating-card">
      <div class="timeline-date">2024.12 - 2025.8</div>
      <div class="timeline-dot"></div>
      <div class="timeline-card">
        <div class="timeline-top">
          <div class="timeline-head">
            <div class="timeline-logo-row">
              <img src="/images/logo/THU_LOGO.png" alt="Tsinghua University logo" class="timeline-logo">
            </div>
            <div class="timeline-head-text">
              <h3><i class="fas fa-microscope"></i> EVAR Lab, IIIS, Tsinghua University</h3>
              <div class="timeline-role">Research Intern</div>
            </div>
          </div>
        </div>
        <div class="timeline-bottom">
          <p>Research Intern at <a href="https://iiis.tsinghua.edu.cn/kxyj/ktzjs/sjyjqrsys_VAR_.htm" class="link-accent">EVAR Lab</a> in THU IIIS, supervised by <a href="https://people.iiis.tsinghua.edu.cn/~gaoyang/yang-gao.weebly.com/index.html" class="link-accent">Prof. Yang Gao</a>.</p>
        </div>
      </div>
    </div>

    <div class="timeline-item floating-card">
      <div class="timeline-date">2025.8 - 2026.3</div>
      <div class="timeline-dot"></div>
      <div class="timeline-card">
        <div class="timeline-top">
          <div class="timeline-head">
            <div class="timeline-logo-row">
              <img src="/images/logo/PKU_LOGO.png" alt="Peking University logo" class="timeline-logo">
            </div>
            <div class="timeline-head-text">
              <h3><i class="fas fa-microscope"></i> HMI Lab, School of Computer Science, Peking University</h3>
              <div class="timeline-role">Research Intern</div>
            </div>
          </div>
        </div>
        <div class="timeline-bottom">
          <p>Research Intern at <a href="https://pku-hmi-lab.github.io/HMI-Web/" class="link-accent">HMI Lab</a> in PKU,  supervised by <a href="https://cs.pku.edu.cn/info/1089/1747.html" class="link-accent">Prof. Shanghang Zhang</a>.</p>
        </div>
      </div>
    </div>

    <div class="timeline-item floating-card">
      <div class="timeline-date">2025.9 - 2026.9</div>
      <div class="timeline-dot"></div>
      <div class="timeline-card">
        <div class="timeline-top">
          <div class="timeline-head">
            <div class="timeline-logo-row">
              <img src="/images/logo/BAAI_LOGO_black.png" alt="BAAI logo" class="timeline-logo">
            </div>
            <div class="timeline-head-text">
              <h3><i class="fas fa-brain"></i> Beijing Academy of Artificial Intelligence (BAAI)</h3>
              <div class="timeline-role">Research Intern</div>
            </div>
          </div>
        </div>
        <div class="timeline-bottom">
          <p>Research Intern at <a href="https://www.baai.ac.cn/" class="link-accent">BAAI</a>, working with <a href="https://cs.pku.edu.cn/info/1089/1747.html" class="link-accent">Prof. Shanghang Zhang</a>.</p>
        </div>
      </div>
    </div>

    <div class="timeline-item floating-card">
      <div class="timeline-date">2026.9 - Present</div>
      <div class="timeline-dot"></div>
      <div class="timeline-card">
        <div class="timeline-top">
          <div class="timeline-head">
            <div class="timeline-logo-row">
              <img src="/images/logo/HKUST_LOGO.png" alt="HKUST logo" class="timeline-logo">
            </div>
            <div class="timeline-head-text">
              <h3><i class="fas fa-university"></i> The Hong Kong University of Science and Technology (HKUST)</h3>
              <div class="timeline-role">Ph.D. Student</div>
            </div>
          </div>
        </div>
        <div class="timeline-bottom">
          <p>Ph.D. Student advised by <a href="https://siruihan2024.github.io/" class="link-accent">Prof. Sirui Han</a> and <a href="https://hkustprovost.hkust.edu.hk/" class="link-accent">Prof. Yike Guo</a>.</p>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- # <i class="fas fa-fire"></i> News
- *2024.12*: &nbsp;🎉🎉 One paper is accepted by The 39th Annual AAAI Conference on Artificial Intelligence (AAAI 2025). <span class="accent-text">See you in Philadelphia!</span>
- *2024.08*: &nbsp;I have joined <span class="primary-gradient-text">Microsoft</span> as a Research Intern under the guidance of Principal Researcher Justin Ding, where I focus on evaluating and enhancing LLM outputs. -->

<span class='anchor' id='publications'></span>
## <i class="fas fa-file-alt"></i> Publications

<div class='paper-box floating-card'>
  <div class='paper-box-image'>
    <div class="badge pulse-accent">CoRL 2026</div>
    <img src='images/paper_teaser/dexroam_teaser.gif' alt="DexRoam teaser" width="100%">
  </div>
  <div class='paper-box-text'>
    <h3>DexRoam: Learning Mobile Bimanual Dexterous Manipulation from Egocentric Whole-Body Human Demonstrations</h3>
    <div class="authors"><strong>Rui Zhou*</strong>, Yibo Yuan*, Junkai Zhao*;, Fangyuan Zhao, Xiaoguang Zhao, Shanghang Zhang&#8224;, Sirui Han&#8224;</div>
    <div class="venue">Conference on Robot Learning (CoRL), 2026</div>
    <div class="links">
      <a href="https://arxiv.org/abs/2609.35761" class="btn-accent link-arxiv"><i class="ai ai-arxiv arxiv-ai-icon"></i> ArXiv</a>
      <a href="https://dexroam.github.io/" class="btn-accent link-project"><i class="fas fa-globe"></i> Project Page</a>
      <a href="https://github.com/zhourui9813/DexRoam" class="btn-accent link-code"><i class="fab fa-github"></i> Data &amp; Alignment Code</a>
      <a href="https://github.com/zhourui9813/DexRoam-Policy-Training" class="btn-accent link-code"><i class="fab fa-github"></i> Policy Training Code</a>
      <a href="https://huggingface.co/datasets/zhourui9813/DexRoam_Realworld_Data" class="btn-accent link-hf"><span class="hf-icon">🤗</span> Dataset</a>
    </div>
  </div>
</div>

<div class='paper-box floating-card'>
  <div class='paper-box-image'>
    <div class="badge pulse-accent">ICRA 2026</div>
    <img src='images/paper_teaser/MotionTrans.gif' alt="MotionTrans teaser" width="100%">
  </div>
  <div class='paper-box-text'>
    <h3>MotionTrans: Human VR Data Enable Motion-Level Learning for Robotic Manipulation Policies</h3>
    <div class="authors">Chengbo Yuan, <strong>Rui Zhou*</strong>, Mengzhen Liu*, Yingdong Hu, Shengjie Wang, Li Yi, Chuan Wen, Shanghang Zhang, Yang Gao&#8224;</div>
    <div class="venue">IEEE International Conference on Robotics & Automation (ICRA), 2026</div>
    <div class="links">
      <a href="https://arxiv.org/abs/2509.17759" class="btn-accent link-arxiv"><i class="ai ai-arxiv arxiv-ai-icon"></i> ArXiv</a>
      <a href="https://motiontrans.github.io/" class="btn-accent link-project"><i class="fas fa-globe"></i> Project Page</a>
      <a href="https://github.com/michaelyuancb/motiontrans" class="btn-accent link-code"><i class="fab fa-github"></i> Code</a>
      <a href="https://huggingface.co/datasets/michaelyuanqwq/motiontrans" class="btn-accent link-hf"><span class="hf-icon">🤗</span> Dataset</a>
    </div>
  </div>
</div>

<div class='paper-box floating-card'>
  <div class='paper-box-image'>
    <div class="badge pulse-accent">IROS 2026</div>
    <img src='images/paper_teaser/STAG-VIO-Video.gif' alt="STAG-VINS teaser" width="100%">
  </div>
  <div class='paper-box-text'>
    <h3>STAG-VIO: Stabilized Prompt-to-Geometry Interface for Robust Dynamic Visual--Inertial Odometry</h3>
    <div class="authors"><strong>Rui Zhou</strong>, Jingbin Liu&#8224;, Junbin Xie, Jianyu Zhang, Yingze Hu, Jiele Zhao</div>
    <div class="venue">IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS), 2026</div>
    <div class="links">
      <a href="https://arxiv.org/abs/2411.19289" class="btn-accent link-arxiv"><i class="ai ai-arxiv arxiv-ai-icon"></i> ArXiv</a>
      <a href="https://stag-vio.github.io/" class="btn-accent link-project"><i class="fas fa-globe"></i> Project Page</a>
      <a href="https://huggingface.co/datasets/zhourui9813/ADUGS-VINS-Dataset" class="btn-accent link-hf"><span class="hf-icon">🤗</span> Dataset</a>
    </div>
  </div>
</div>

<div class='paper-box floating-card'>
  <div class='paper-box-image'>
    <div class="badge pulse-accent">ACM MM 2026</div>
    <img src='images/paper_teaser/TwinRL.gif' alt="TwinRL teaser" width="100%">
  </div>
  <div class='paper-box-text'>
    <h3>TwinRL: Digital Twin-Driven Reinforcement Learning for Real-World Robotic Manipulation</h3>
    <div class="authors">Qinwen Xu*, Jiaming Liu*, <strong>Rui Zhou*</strong>, Shaojun Shi*, Nuowei Han*, Zhuoyang Liu, Chenyang Gu, Yang Yue, Gao Huang, Wenzhao Zheng, Sirui Han, Peng Jia, Shanghang Zhang&#8224;</div>
    <div class="venue">ACM Multimedia 2026</div>
    <div class="links">
      <a href="https://arxiv.org/abs/2602.09023" class="btn-accent link-arxiv"><i class="ai ai-arxiv arxiv-ai-icon"></i> ArXiv</a>
      <a href="https://twinrl.github.io/" class="btn-accent link-project"><i class="fas fa-globe"></i> Project Page</a>
      <a href="https://github.com/zhourui9813/TwinRL" class="btn-accent link-code"><i class="fab fa-github"></i> Code</a>
      <a href="https://drive.google.com/drive/folders/1f58K3IYd3RjkA-oTWW17bSZk4EM06JCV" class="btn-accent link-data">
        <i class="fab fa-google-drive"></i> Assets &amp; Dataset
      </a>
    </div>
  </div>
</div>

<div class='paper-box floating-card'>
  <div class='paper-box-image'>
    <div class="badge pulse-accent">ArXiv</div>
    <img src='images/paper_teaser/Video2Act.gif' alt="Video2Act teaser" width="100%">
  </div>
  <div class='paper-box-text'>
    <h3>Video2Act: A Dual-System Video Diffusion Policy with Robotic Spatio-Motional Modeling</h3>
    <div class="authors">Yueru Jia*, Jiaming Liu*, Shengbang Liu*, <strong>Rui Zhou</strong>, Wanhe Yu, Yuyang Yan, Xiaowei Chi, Yandong Guo, Boxin Shi, Shanghang Zhang&#8224;</div>
    <div class="venue">In Submission</div>
    <div class="links">
      <a href="https://arxiv.org/abs/2512.03044" class="btn-accent link-arxiv"><i class="ai ai-arxiv arxiv-ai-icon"></i> ArXiv</a>
      <a href="https://video2act.github.io/" class="btn-accent link-project"><i class="fas fa-globe"></i> Project Page</a>
      <a href="https://github.com/jiayueru/Video2Act" class="btn-accent link-code"><i class="fab fa-github"></i> Code</a>
    </div>
  </div>
</div>





<!--- Qiyang Chen, Yuezhi Wang, **Jinxiang Xie**, Guozheng Li, Chi Harold Liu. $M^3$ Trader: Multimodal Macro–Micro Inference with LLM-Guided Reinforcement Learning for Quantitative Trading. **Under Review**.-->


<span class='anchor' id='projects'></span>
## <i class="fas fa-diagram-project"></i> Projects

<div class='paper-box floating-card'>
  <div class='paper-box-image'>
    <div class="badge pulse-accent">Open Source</div>
    <img src='images/paper_teaser/Dextelegym.gif' alt="Quest3 Teleop preview" width="100%">
  </div>
  <div class='paper-box-text'>
    <h3>DexTeleGym: immersive VR bimanual teleoperation in NVIDIA Isaac Gym</h3>
    <div class="authors"><strong>Rui Zhou</strong></div>
    <p>DexTeleGym is an immersive VR bimanual teleoperation pipeline for NVIDIA Isaac Gym, enabling real-time control of dual Franka Panda arms equipped with Dexterous Hands using Meta Quest 3. It features low-latency WebRTC video streaming, robust hand tracking and gesture-based control, multi-modal visual feedback (RGB/depth/segmentation), and episode recording for collecting high-quality teleoperation demonstrations and datasets for learning-based manipulation.</p>
    <div class="links">
      <a href="https://github.com/zhourui9813/DexTeleGym" class="btn-accent link-code"><i class="fab fa-github"></i> Code</a>
    </div>
  </div>
</div>



<span class='anchor' id='honors'></span>
## <i class="fas fa-trophy"></i> Honors & Awards
- *2026-06*: Outstanding Undergraduate Thesis, Wuhan University
- *2026-06*: Outstanding Undergraduate Graduate, Class of 2026
- *2025-08*: 2nd Prize, National Level, National Undergraduate Electronics Design Contest
- *2024-12*: National Scholarship
- *2024-11*: Wuhan University Excellent Student Class A Scholarship
- *2024-07*: 2nd Prize, China Integrated Circuit Innovation and Entrepreneurship Competition
- *2023-12*: 1st Prize, Mathematics competition of Chinese
- *2023-11*: Wuhan University Huang Zhangren Special Scholarship
- *2023-11*: Wuhan University Excellent Student Class A Scholarship
- *2023-08*: 1st Prize, Provincial Level, National Undergraduate Electronics Design Contest
