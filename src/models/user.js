import { model, Schema } from 'mongoose';

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
      trim: true,
    },
    avatar: {
      type: String,
      required: true,
    },
  },
  { timestamps: true, versionKey: false },
);

userSchema.methods.toJSON = function () {
  const object = this.toObject();

  delete object.password;

  return object;
};

userSchema.pre('save', function (next) {
  if (!this.avatar) {
    this.avatar = 'https://ac.goit.global/fullstack/react/default-avatar.jpg';
  }
  next();
});

export const User = model('User', userSchema);
