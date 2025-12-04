import type { ButtonInterface } from './ButtonInterface';

export class CustomButton {
  props: ButtonInterface;

  constructor(data: ButtonInterface) {
    this.props = data;
  }

  render() {
    return (
      <button
        onClick={this.props.onClick}
        style={{
          backgroundColor: this.props.bgColor,
          color: this.props.color,
          fontSize: this.props.size,
        }}
      >
        {this.props.title}
      </button>
    );
  }
}
