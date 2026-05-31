"use client";

import * as React from "react";

type ButtonPrimaryProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
};

export const ButtonPrimary = React.forwardRef<HTMLButtonElement, ButtonPrimaryProps>(
  function ButtonPrimary({ asChild = false, className = "", children, type = "button", ...props }, ref) {
	const mergedClassName = ["button-primary", className].filter(Boolean).join(" ");

	if (asChild) {
	  const child = React.Children.toArray(children).find(React.isValidElement) as
		| React.ReactElement<{ className?: string }>
		| undefined;

	  if (child) {
		return React.cloneElement(child, {
		  ...props,
		  className: [child.props.className, mergedClassName].filter(Boolean).join(" "),
		});
	  }
	}

	return (
	  <button ref={ref} type={type} className={mergedClassName} {...props}>
		{children}
	  </button>
	);
  }
);

ButtonPrimary.displayName = "ButtonPrimary";
