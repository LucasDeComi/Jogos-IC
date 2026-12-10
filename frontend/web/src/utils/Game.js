export default class Game {
  constructor(_name, _category, _skill, _color, _movementFocuses = [], _description = "") {
    this.name = _name;
    this.category = _category;
    this.skill = _skill;
    this.color = _color;
    this.movementFocuses = [..._movementFocuses];
    this.description = _description;
  }
}