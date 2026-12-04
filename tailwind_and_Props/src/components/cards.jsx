import React from "react";

function Cards({ title, area }) {
  // destructuring props to {title , area}
  //   console.log(props.title);
  return (
    <article className="relative overflow-hidden rounded-xl bg-white ring-1 ring-gray-200 transition-shadow hover:shadow-lg has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-indigo-600 dark:bg-gray-900 dark:ring-gray-700 dark:has-[a:focus-visible]:outline-indigo-300">
      <img
        alt=""
        src="https://images.pexels.com/photos/31477969/pexels-photo-31477969.jpeg"
        className="aspect-2/1 w-full object-cover"
      />
      <div className="p-5">
        <p className="text-2xl font-semibold text-gray-900 dark:text-white">
          {title}
        </p>
        <h3 className="mt-1 text-sm text-gray-600 dark:text-gray-300">
          <a
            href="#"
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {area}
          </a>
        </h3>
      </div>
    </article>
  );
}

export default Cards;
