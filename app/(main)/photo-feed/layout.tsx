export default function PhotoFeedLayout(props: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <div>
      {props.modal}
      <div>{props.children}</div>
    </div>
  );
}
