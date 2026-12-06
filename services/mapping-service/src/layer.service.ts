export class LayerService {
  catalog() {
    return ["rainfall", "drought", "flood", "forest", "water", "livestock"].map((id) => ({
      id, type: "vector", attribution: "ClimateOS operating picture",
    }));
  }
}
