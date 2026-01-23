import { Entity } from './entity.js';

interface InstructorProps {
  name: string;
}

export class Instructor extends Entity<InstructorProps> {
  get name(): string {
    return this.props.name;
  }

  constructor(props: InstructorProps, id?: string) {
    super(props, id);
  }
}
