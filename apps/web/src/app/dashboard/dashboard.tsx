"use client";
import { Button } from "@/components/ui/button";
// import { authClient } from "@/lib/auth-client";

// 	{}: // customerState,
// {
//   // customerState: ReturnType<typeof authClient.customer.state>;
//   // session: typeof authClient.$Infer.Session;
// }
// const hasProSubscription =
//   (customerState?.activeSubscriptions?.length ?? 0) > 0;
// console.log("Active subscriptions:", customerState?.activeSubscriptions);

export default function Dashboard() {
	return (
		<>
			<p>Plan: Free</p>
			{/* {hasProSubscription ? (
        <Button onClick={async () => await authClient.customer.portal()}>
          Manage Subscription
        </Button>
      ) : (
        <Button
          onClick={async () => await authClient.checkout({ slug: "pro" })}
        >
          Upgrade to Pro
        </Button>
      )} */}
			<Button disabled>Upgrade to Pro (Coming Soon)</Button>
		</>
	);
}
