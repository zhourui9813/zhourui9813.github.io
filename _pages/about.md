---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

<section id="about-me" class="about-intro" aria-label="About me" markdown="1">
I am a first-year Ph.D. student in Artificial Intelligence at **The Hong Kong University of Science and Technology (HKUST)**, advised by <a href="https://siruihan2024.github.io/">Prof. Sirui Han</a> and <a href="https://hkustprovost.hkust.edu.hk/">Prof. Yike Guo</a>.

Previously, I was a research intern at the <a href="https://github.com/PKU-HMI-Lab">HMI Lab</a>, Peking University, and the Beijing Academy of Artificial Intelligence (BAAI), supervised by <a href="https://scholar.google.com/citations?user=voqw10cAAAAJ&hl=zh-CN&authuser=1">Prof. Shanghang Zhang</a>. I also interned at the <a href="https://iiis.tsinghua.edu.cn/kxyj/ktzjs/sjyjqrsys_VAR_.htm">EVAR Lab</a>, IIIS, Tsinghua University, under the supervision of <a href="https://yang-gao.weebly.com/">Prof. Yang Gao</a>. I received my B.Eng. degree from the Electronic Information School, Wuhan University.

Feel free to reach out if you'd like to discuss research or explore potential collaboration!

My research focuses on **embodied intelligence and robot learning**, with an emphasis on dexterous and mobile manipulation. I am particularly interested in leveraging human demonstrations to enable scalable and generalizable robot skill learning.
{: .research-focus data-art="{{ '/images/research-g1.svg' | relative_url }}"}
</section>

<section id="news" aria-labelledby="-news">
  <h2 id="-news"><i class="fas fa-fire" aria-hidden="true"></i> News</h2>

<ol class="news-list" role="list">
  <li>
    <time datetime="2026-09">2026.09</time>
    <span><a href="https://dexroam.github.io/" data-summary="A mobile robot learns two-handed tasks from first-person videos.">DexRoam</a> is accepted by <strong>CoRL 2026!</strong></span>
  </li>
  <li>
    <time datetime="2026-07">2026.07</time>
    <span><a href="https://twinrl.github.io/" data-summary="Robots refine manipulation skills with a digital twin.">TwinRL</a> is accepted by <strong>ACM MM 2026!</strong></span>
  </li>
  <li>
    <time datetime="2026-06">2026.06</time>
    <span><a href="https://stag-vio.github.io/" data-summary="Geometry cues help track the camera in dynamic scenes.">STAG-VIO</a> is accepted by <strong>IROS 2026!</strong></span>
  </li>
  <li>
    <time datetime="2026-02">2026.02</time>
    <span><a href="https://motiontrans.github.io/" data-summary="Robots learn manipulation skills from human motions in VR.">MotionTrans</a> is accepted by <strong>ICRA 2026!</strong></span>
  </li>
</ol>
</section>

{% include experience.html %}

<section id="publications" aria-labelledby="-publications">
  <h2 id="-publications"><i class="fas fa-file-alt" aria-hidden="true"></i> Publications</h2>

<div class='paper-box publication'>
  {% include research-preview.html file="dexroam_teaser" name="DexRoam" paper="2609.35761" alt="DexRoam teaser" %}
  <div class='paper-box-text'>
    <h3>DexRoam: Learning Mobile Bimanual Dexterous Manipulation from Egocentric <span>Whole-Body</span> Human Demonstrations</h3>
    {% include publication-authors.html names="Rui Zhou*, Yibo Yuan*, Junkai Zhao*, Fangyuan Zhao, Xiaoguang Zhao, Shanghang Zhang†, Sirui Han†" %}
    <div class="venue"><span class="conference">CoRL 2026</span> · Conference on Robot Learning</div>
    <div class="links">
      <a href="https://arxiv.org/abs/2609.35761" class="btn-accent link-arxiv"><i class="ai ai-arxiv arxiv-ai-icon" aria-hidden="true"></i> ArXiv</a>
      <a href="https://dexroam.github.io/" class="btn-accent link-project"><i class="fas fa-globe" aria-hidden="true"></i> Project Page</a>
      <a href="https://github.com/zhourui9813/DexRoam" class="btn-accent link-code"><i class="fab fa-github" aria-hidden="true"></i> Data &amp; Alignment Code</a>
      <a href="https://github.com/zhourui9813/DexRoam-Policy-Training" class="btn-accent link-code"><i class="fab fa-github" aria-hidden="true"></i> Policy Training Code</a>
      <a href="https://huggingface.co/datasets/zhourui9813/DexRoam_Realworld_Data" class="btn-accent link-hf"><span class="hf-icon" aria-hidden="true">🤗</span> Dataset</a>
    </div>
  </div>
</div>

<div class='paper-box publication'>
  {% include research-preview.html file="MotionTrans" name="MotionTrans" paper="2509.17759" alt="MotionTrans teaser" %}
  <div class='paper-box-text'>
    <h3>MotionTrans: Human VR Data Enable <span>Motion-Level</span> Learning for Robotic Manipulation Policies</h3>
    {% include publication-authors.html names="Chengbo Yuan, Rui Zhou*, Mengzhen Liu*, Yingdong Hu, Shengjie Wang, Li Yi, Chuan Wen, Shanghang Zhang, Yang Gao†" %}
    <div class="venue"><span class="conference">ICRA 2026</span> · IEEE International Conference on Robotics &amp; Automation</div>
    <div class="links">
      <a href="https://arxiv.org/abs/2509.17759" class="btn-accent link-arxiv"><i class="ai ai-arxiv arxiv-ai-icon" aria-hidden="true"></i> ArXiv</a>
      <a href="https://motiontrans.github.io/" class="btn-accent link-project"><i class="fas fa-globe" aria-hidden="true"></i> Project Page</a>
      <a href="https://github.com/michaelyuancb/motiontrans" class="btn-accent link-code"><i class="fab fa-github" aria-hidden="true"></i> Code</a>
      <a href="https://huggingface.co/datasets/michaelyuanqwq/motiontrans" class="btn-accent link-hf"><span class="hf-icon" aria-hidden="true">🤗</span> Dataset</a>
    </div>
  </div>
</div>

<div class='paper-box publication'>
  {% include research-preview.html file="STAG-VIO-Video" name="STAG-VIO" paper="2411.19289" alt="STAG-VIO teaser" %}
  <div class='paper-box-text'>
    <h3><span>STAG-VIO:</span> Stabilized <span>Prompt-to-Geometry</span> Interface for Robust Dynamic <span>Visual--Inertial</span> Odometry</h3>
    {% include publication-authors.html names="Rui Zhou, Jingbin Liu†, Junbin Xie, Jianyu Zhang, Yingze Hu, Jiele Zhao" %}
    <div class="venue"><span class="conference">IROS 2026</span> · IEEE/RSJ International Conference on Intelligent Robots and Systems</div>
    <div class="links">
      <a href="https://arxiv.org/abs/2411.19289" class="btn-accent link-arxiv"><i class="ai ai-arxiv arxiv-ai-icon" aria-hidden="true"></i> ArXiv</a>
      <a href="https://stag-vio.github.io/" class="btn-accent link-project"><i class="fas fa-globe" aria-hidden="true"></i> Project Page</a>
      <a href="https://huggingface.co/datasets/zhourui9813/ADUGS-VINS-Dataset" class="btn-accent link-hf"><span class="hf-icon" aria-hidden="true">🤗</span> Dataset</a>
    </div>
  </div>
</div>

<div class='paper-box publication'>
  {% include research-preview.html file="TwinRL" name="TwinRL" paper="2602.09023" alt="TwinRL teaser" %}
  <div class='paper-box-text'>
    <h3>TwinRL: Digital <span>Twin-Driven</span> Reinforcement Learning for <span>Real-World</span> Robotic Manipulation</h3>
    {% include publication-authors.html names="Qinwen Xu*, Jiaming Liu*, Rui Zhou*, Shaojun Shi*, Nuowei Han*, Zhuoyang Liu, Chenyang Gu, Shuo Gu, Yang Yue, Gao Huang, Wenzhao Zheng, Sirui Han, Peng Jia, Shanghang Zhang†" %}
    <div class="venue"><span class="conference">ACM MM 2026</span> · ACM Multimedia</div>
    <div class="links">
      <a href="https://arxiv.org/abs/2602.09023" class="btn-accent link-arxiv"><i class="ai ai-arxiv arxiv-ai-icon" aria-hidden="true"></i> ArXiv</a>
      <a href="https://twinrl.github.io/" class="btn-accent link-project"><i class="fas fa-globe" aria-hidden="true"></i> Project Page</a>
      <a href="https://github.com/zhourui9813/TwinRL" class="btn-accent link-code"><i class="fab fa-github" aria-hidden="true"></i> Code</a>
      <a href="https://drive.google.com/drive/folders/1f58K3IYd3RjkA-oTWW17bSZk4EM06JCV" class="btn-accent link-data">
        <i class="fab fa-google-drive" aria-hidden="true"></i> Assets &amp; Dataset
      </a>
    </div>
  </div>
</div>

<div class='paper-box publication'>
  {% include research-preview.html file="Video2Act" name="Video2Act" paper="2512.03044" alt="Video2Act teaser" %}
  <div class='paper-box-text'>
    <h3>Video2Act: A <span>Dual-System</span> Video Diffusion Policy with Robotic <span>Spatio-Motional</span> Modeling</h3>
    {% include publication-authors.html names="Yueru Jia*, Jiaming Liu*, Shengbang Liu*, Rui Zhou, Wanhe Yu, Yuyang Yan, Xiaowei Chi, Yandong Guo, Boxin Shi, Shanghang Zhang†" %}
    <div class="venue"><span class="conference">ArXiv</span> · In Submission</div>
    <div class="links">
      <a href="https://arxiv.org/abs/2512.03044" class="btn-accent link-arxiv"><i class="ai ai-arxiv arxiv-ai-icon" aria-hidden="true"></i> ArXiv</a>
      <a href="https://video2act.github.io/" class="btn-accent link-project"><i class="fas fa-globe" aria-hidden="true"></i> Project Page</a>
      <a href="https://github.com/jiayueru/Video2Act" class="btn-accent link-code"><i class="fab fa-github" aria-hidden="true"></i> Code</a>
    </div>
  </div>
</div>
</section>

<section id="projects" aria-labelledby="-projects">
  <h2 id="-projects"><i class="fas fa-diagram-project" aria-hidden="true"></i> Projects</h2>

<div class='paper-box project'>
  {% include research-preview.html file="Dextelegym" name="DexTeleGym" alt="Quest3 Teleop preview" width=640 height=540 %}
  <div class='paper-box-text'>
    <div class="badge">Open Source</div>
    <h3>DexTeleGym: immersive VR bimanual teleoperation in NVIDIA Isaac Gym</h3>
    {% include publication-authors.html names="Rui Zhou" %}
    <p>DexTeleGym is an immersive VR bimanual teleoperation pipeline for NVIDIA Isaac Gym, enabling real-time control of dual Franka Panda arms equipped with Dexterous Hands using Meta Quest 3.</p>
    <p>It features low-latency WebRTC video streaming, robust hand tracking and gesture-based control, multi-modal visual feedback (RGB/<wbr>depth/<wbr>segmentation), and episode recording for collecting high-quality teleoperation demonstrations and datasets for learning-based manipulation.</p>
    <div class="links">
      <a href="https://github.com/zhourui9813/DexTeleGym" class="btn-accent link-code"><i class="fab fa-github" aria-hidden="true"></i> Code</a>
    </div>
  </div>
</div>
</section>

<section id="honors" class="honors-list" aria-labelledby="-honors--awards">
  <h2 id="-honors--awards"><i class="fas fa-trophy" aria-hidden="true"></i> Honors &amp; Awards</h2>
  {% assign years = site.data.honors | group_by_exp: "item", "item.date | slice: 0, 4" %}
  {% for year in years %}
  <div class="honors-year">
    <h3>{{ year.name }}</h3>
    <ol role="list">
      {% for item in year.items %}
      <li>
        <time datetime="{{ item.date }}">{{ item.date | append: '-01' | date: '%b' }}</time>
        <span><strong>{{ item.award | escape }}</strong>{% if item.detail %}, {{ item.detail | escape }}{% endif %}</span>
      </li>
      {% endfor %}
    </ol>
  </div>
  {% endfor %}
</section>
