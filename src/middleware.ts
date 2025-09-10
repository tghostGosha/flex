import createMiddleware from 'next-intl/middleware';
import {routing} from "@/i18n/routing";
import {NextRequest} from "next/server";

export default function middleware(request: NextRequest) {
	const response = createMiddleware(routing)(request);
	if (request.nextUrl.pathname === '/') {
		return response;
	}

	return response;
}

export const config = {
	matcher: '/((?!api|trpc|_next|_vercel|.*\\..*).*)',

};

