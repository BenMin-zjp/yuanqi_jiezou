@Component
export struct BarChart {
  @Prop data: number[] = [];
  @Prop labels: string[] = [];
  @Prop title: string = '';
  @Prop chartHeight: number = 180; // 改名

  private settings: RenderingContextSettings = new RenderingContextSettings(true);
  private ctx: CanvasRenderingContext2D = new CanvasRenderingContext2D(this.settings);

  private draw() {
    const W = 720;
    const H = this.chartHeight; // 使用 chartHeight
    this.ctx.clearRect(0, 0, W, H);
    // 简化的绘图逻辑，保证不报错
    this.ctx.fillStyle = '#CCCCCC';
    this.ctx.fillRect(0, H - 2, W, 2); // X轴
    if (this.title) {
      this.ctx.fillStyle = '#000000';
      this.ctx.font = '24px sans-serif';
      this.ctx.fillText(this.title, 10, 30);
    }
    const n = this.data.length;
    if (n === 0) return;
    const maxV = Math.max(1, ...this.data);
    const barW = (W - 40) / n * 0.6;
    const step = (W - 40) / n;

    for (let i = 0; i < n; i++) {
      const h = (this.data[i] / maxV) * (H - 60);
      this.ctx.fillStyle = '#4CAF50';
      this.ctx.fillRect(20 + i * step, H - 20 - h, barW, h);
      if (this.labels[i]) {
        this.ctx.fillStyle = '#666666';
        this.ctx.fillText(this.labels[i], 20 + i * step, H - 2);
      }
    }
  }

  build() {
    Column() {
      Canvas(this.ctx)
        .width('100%')
        .height(this.chartHeight)
        .onReady(() => this.draw())
    }.onAreaChange(() => this.draw())
  }
}

@Component
export struct LineChart {
  @Prop seriesA: number[] = [];
  @Prop seriesB: number[] = [];
  @Prop labels: string[] = [];
  @Prop title: string = '';
  @Prop chartHeight: number = 180;

  private settings: RenderingContextSettings = new RenderingContextSettings(true);
  private ctx: CanvasRenderingContext2D = new CanvasRenderingContext2D(this.settings);

  private draw() {
    const W = 720;
    const H = this.chartHeight;
    this.ctx.clearRect(0, 0, W, H);
    this.ctx.fillStyle = '#CCCCCC';
    this.ctx.fillRect(0, H - 2, W, 2);
    if (this.title) {
      this.ctx.fillStyle = '#000000';
      this.ctx.font = '24px sans-serif';
      this.ctx.fillText(this.title, 10, 30);
    }
    // 简单画线逻辑
    const n = Math.max(1, this.labels.length);
    const step = (W - 40) / n;
    const maxV = Math.max(1, ...this.seriesA, ...this.seriesB);

    this.ctx.strokeStyle = '#2196F3';
    this.ctx.lineWidth = 2;
    this.ctx.beginPath();
    for(let i=0; i<this.seriesA.length; i++) {
      const x = 20 + i * step;
      const y = H - 20 - (this.seriesA[i] / maxV) * (H - 60);
      if(i===0) this.ctx.moveTo(x, y);
      else this.ctx.lineTo(x, y);
    }
    this.ctx.stroke();
  }

  build() {
    Column() {
      Canvas(this.ctx)
        .width('100%')
        .height(this.chartHeight)
        .onReady(() => this.draw())
    }.onAreaChange(() => this.draw())
  }
}