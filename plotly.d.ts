declare module "plotly.js-dist-min" {
  const Plotly: {
    newPlot(
      target: string | HTMLElement,
      data: Array<{ x: number[], y: number[], type: "scatter", mode: "lines", name: string }>,
      layout: Record<string, unknown>,
      config: { responsive: boolean }
    ): Promise<HTMLElement>;
  };
  export default Plotly;
}
