import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function BuildFlareTabs() {
    return (
        <div className="p-6 pr-20">
            {/* Code Tabs */}
            <Tabs defaultValue="solidity" className="">
                <TabsList className="">
                    <TabsTrigger className="w-[95px] cursor-pointer" value="solidity">
                        Solidity
                    </TabsTrigger>
                    <TabsTrigger className="w-[95px] cursor-pointer" value="javascript">
                        JavaScript
                    </TabsTrigger>
                    <TabsTrigger className="w-[95px] cursor-pointer" value="python">
                        Python
                    </TabsTrigger>
                    <TabsTrigger className="w-[90px] cursor-pointer" value="rust">
                        Rust
                    </TabsTrigger>
                    <TabsTrigger className="w-[95px] cursor-pointer" value="go">
                        Go
                    </TabsTrigger>
                </TabsList>

                {/* Solidity Tab */}
                <TabsContent value="solidity">
                    <img src="/images/solidity.png" />
                </TabsContent>

                {/* JavaScript Tab */}
                <TabsContent value="javascript">
                    <img src="/images/Javascript.png" />
                </TabsContent>

                {/* Add other language tabs like Python, Rust, Go as needed */}
                <TabsContent value="python">
                    <img src="/images/python.png" alt="" />
                </TabsContent>

                <TabsContent value="rust">
                    <img src="/images/rust.png" alt="" />
                </TabsContent>

                <TabsContent value="go">
                    <img src="/images/go.png" alt="" />
                </TabsContent>
            </Tabs>
        </div>
    );
}
